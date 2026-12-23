'use client';
import Lenis from 'lenis';
import { store } from './store';
import { scramble, split, hideChars, showChars, buildOdo, rollOdo } from './text';
import { ParticleScene } from '@/components/three/ParticleScene';
import projects from '@/content/projects.json';
import toolkit from '@/content/toolkit.json';
import capabilities from '@/content/capabilities.json';
import processData from '@/content/process.json';
import testimonials from '@/content/testimonials.json';

// Elements the engine drives are tagged with data-ref="name" in the components.
const $ = (n) => document.querySelector(`[data-ref="${n}"]`);
// Background tint and morph window per scene (see content/sections.json).
const BG = [[5,5,5],[8,8,10],[6,6,8],[6,7,14],[10,10,12],[7,7,9],[4,4,6],[8,6,14]];
const WIN = [0.6, 0.6, 0.55, 0.55, 0.55, 0.5, 0.6, 0.6];

let current = null;
let extLenis = null; // set by PageEngine on inner pages
export function registerLenis(l) { extLenis = l; }
const activeLenis = () => (current && current.lenis) || extLenis;

/* ---------- Public helpers used by components ---------- */
export function scrollToId(id, duration = 2.2) {
  if (store.get().menu) setMenu(false);
  const el = id === 'intro' ? document.body : document.getElementById(id);
  if (!el) { window.location.href = '/#' + id; return; } // section lives on the homepage
  const top = id === 'intro' ? 0 : el.getBoundingClientRect().top + window.scrollY, l = activeLenis();
  if (l) { l.start(); l.scrollTo(top, { duration }); } else window.scrollTo({ top, behavior: 'smooth' });
}
// Scroll to a fraction (0-1) of a pinned section's scroll span.
export function scrollToProgress(id, frac, duration = 1.4) {
  const el = document.getElementById(id); if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY, span = el.offsetHeight - innerHeight, yy = top + span * frac;
  const e = current;
  if (e && e.lenis) e.lenis.scrollTo(yy, { duration }); else window.scrollTo({ top: yy, behavior: 'smooth' });
}
export function setMenu(open) {
  store.set({ menu: open });
  const e = current; if (e && e.lenis && e.phase === 2) open ? e.lenis.stop() : e.lenis.start();
  else if (!e && extLenis) open ? extLenis.stop() : extLenis.start();
}
export function setCtaHover(v) { if (current) current.ctaHover = v ? 1 : 0; }
export function setTestimonialHover(v) { if (current) current.tHover = v; }
export function resetTestimonialTimer() { if (current) current.tT = 0; }

/* ---------- Engine: one rAF loop for scroll, text, cursor, preloader and 3D ---------- */
export class Engine {
  start() {
    current = this;
    this.rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fine = matchMedia('(pointer: fine)').matches;
    this.mobile = innerWidth < 1024;
    this.mouse = { x: 0, y: 0, px: innerWidth / 2, py: innerHeight / 2 }; this.ms = { x: 0, y: 0 };
    this.cs = { dx: innerWidth / 2, dy: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2, mode: '', applied: null };
    this.t0 = performance.now(); this.last = this.t0; this.phase = 0; this.preP = 0; this.introT = 0; this.ready3 = false;
    this.ctaHover = 0; this.ctaS = 0; this.marqX = 0; this.lastY = 0; this.frame = 0; this.secS = null; this.bgS = [5, 5, 5]; this.lastSec = -1; this.tT = 0;
    this.nSkills = toolkit.items.length; this.nCaps = capabilities.items.length; this.nSteps = processData.steps.length; this.nT = testimonials.items.length;

    ['onResize', 'onMove', 'onOver', 'loop', 'onWheel'].forEach((k) => (this[k] = this[k].bind(this)));
    window.addEventListener('resize', this.onResize); window.addEventListener('mousemove', this.onMove); document.addEventListener('mouseover', this.onOver);
    window.addEventListener('wheel', this.onWheel, { passive: false, capture: true });

    if (this.fine) { document.documentElement.classList.add('cc-on'); $('ring').style.display = 'flex'; $('dot').style.display = 'block'; }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    this.prepText(); this.setupMarquee(); this.boot();
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf); clearTimeout(this.capT);
    window.removeEventListener('resize', this.onResize); window.removeEventListener('mousemove', this.onMove); document.removeEventListener('mouseover', this.onOver);
    window.removeEventListener('wheel', this.onWheel, { capture: true });
    document.documentElement.classList.remove('cc-on'); document.documentElement.style.overflow = '';
    if (this.io) this.io.disconnect(); if (this.lenis) this.lenis.destroy(); if (this.scene3) this.scene3.dispose();
    if (current === this) current = null;
  }

  boot() {
    if (!this.rm) { this.lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 }); this.lenis.stop(); }
    const fontP = document.fonts && document.fonts.load ? document.fonts.load('600 200px "Clash Display"') : Promise.resolve();
    Promise.race([fontP, new Promise((r) => setTimeout(r, 1500))]).catch(() => {}).then(() => {
      try { this.scene3 = new ParticleScene($('canvas'), this.mobile); } catch (err) { console.warn('WebGL unavailable', err); this.scene3 = null; }
      this.ready3 = true;
    });
  }

  onResize() {
    const mobile = innerWidth < 1024; this.mobile = mobile;
    store.set({ mobile, short: innerHeight < 820 });
    if (this.scene3) this.scene3.resize(mobile);
    this.secS = null;
  }

  onMove(e) {
    const m = this.mouse; m.px = e.clientX; m.py = e.clientY; m.x = (e.clientX / innerWidth) * 2 - 1; m.y = -((e.clientY / innerHeight) * 2 - 1);
    if (!this.fine || this.rm) return;
    // Magnetic buttons: only pull while the pointer is inside the button's border.
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      if (!el.dataset.mt) { el.dataset.mt = '1'; el.style.transition = (el.style.transition ? el.style.transition + ', ' : '') + 'transform .6s cubic-bezier(.19,1,.22,1)'; }
      const tx = el._mx || 0, ty = el._my || 0, inside = e.clientX >= r.left - tx - 2 && e.clientX <= r.right - tx + 2 && e.clientY >= r.top - ty - 2 && e.clientY <= r.bottom - ty + 2;
      el._mx = inside ? dx * 0.25 : 0; el._my = inside ? dy * 0.25 : 0;
      el.style.transform = inside ? `translate(${el._mx}px, ${el._my}px)` : '';
    });
  }

  onOver(e) { const t = e.target.closest ? e.target.closest('[data-cursor]') : null; this.cs.mode = t ? t.dataset.cursor : ''; }

  /* ---------- Text reveal setup ---------- */
  prepText() {
    const rm = this.rm;
    document.querySelectorAll('[data-hsplit]').forEach((el) => (rm ? split(el) : hideChars(el)));
    document.querySelectorAll('[data-hfade]').forEach((el) => { if (rm) return; el.style.opacity = '0'; el.style.transform = 'translateY(18px)'; });
    if (!rm) $('nav').style.opacity = '0';
    this.words = [...document.querySelectorAll('[data-words]')].map((el) => {
      const ws = el.textContent.split(' '); el.textContent = '';
      const spans = ws.map((w, i) => { const s = document.createElement('span'); s.textContent = w + (i < ws.length - 1 ? ' ' : ''); s.style.transition = 'opacity .35s'; if (!rm) s.style.opacity = '0.14'; el.appendChild(s); return s; });
      return { el, spans, lit: -1 };
    });
    document.querySelectorAll('[data-odo]').forEach((el) => { buildOdo(el); if (rm) rollOdo(el); });
    const splits = [...document.querySelectorAll('[data-split]')], fades = [...document.querySelectorAll('[data-fade]')], scr = [...document.querySelectorAll('[data-scr]')], odos = [...document.querySelectorAll('[data-odo]')];
    if (rm) { splits.forEach((el) => split(el)); return; }
    splits.forEach((el) => hideChars(el));
    fades.forEach((el) => { el.style.opacity = '0'; el.style.transform = 'translateY(30px)'; el.style.transition = 'opacity 1s ease, transform 1.3s cubic-bezier(.19,1,.22,1)'; });
    this.io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting || this.phase < 2) return;
      const el = en.target, d = +(el.dataset.d || 0);
      if (el.dataset.split) showChars(el, d);
      else if (el.dataset.fade) { el.style.transitionDelay = d + 's'; el.style.opacity = '1'; el.style.transform = 'none'; }
      else if (el.dataset.scr) scramble(el, 800);
      else if (el.dataset.odo) rollOdo(el);
      this.io.unobserve(el);
    }), { threshold: 0.2, rootMargin: '0px 0px -5% 0px' });
    [...splits, ...fades, ...scr, ...odos].forEach((el) => this.io.observe(el));
  }

  setupMarquee() {
    const el = $('marq'); if (!el) return; let down = false, lx = 0;
    el.addEventListener('pointerdown', (e) => { down = true; lx = e.clientX; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (down) { this.marqX += e.clientX - lx; lx = e.clientX; } });
    const up = () => { down = false; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  /* ---------- Preloader → hero ---------- */
  updatePre() {
    if (!this.preDigits) this.preDigits = [...document.querySelectorAll('[data-pd]')];
    const ds = String(Math.round(this.preP * 100)).padStart(3, '0');
    this.preDigits.forEach((el, k) => { el.style.transform = 'translateY(' + -(+ds[k]) + 'em)'; });
  }
  startIntro(now) {
    this.phase = 1; this.introStart = now; this.updatePre();
    const preN = $('preN'); preN.style.opacity = '0'; preN.style.transform = 'translateY(30px)';
    setTimeout(() => document.querySelectorAll('[data-curtain]').forEach((el, k) => { el.style.transform = k ? 'translateY(101%)' : 'translateY(-101%)'; }), this.rm ? 0 : 480);
    setTimeout(() => {
      document.querySelectorAll('[data-hsplit]').forEach((el) => showChars(el, +(el.dataset.d || 0)));
      document.querySelectorAll('[data-hfade]').forEach((el, i) => { el.style.transition = `opacity 1s ease ${0.5 + i * 0.08}s, transform 1.2s cubic-bezier(.19,1,.22,1) ${0.5 + i * 0.08}s`; el.style.opacity = '1'; el.style.transform = 'none'; });
      const nav = $('nav'); nav.style.transition = 'opacity 1s ease .6s'; nav.style.opacity = '1';
    }, this.rm ? 0 : 900);
    setTimeout(() => { $('pre').style.display = 'none'; }, 1900);
  }
  endIntro() {
    const cv = $('canvas'); if (cv) cv.style.zIndex = '2';
    this.phase = 2; document.documentElement.style.overflow = '';
    if (this.lenis && !store.get().menu) this.lenis.start();
    this.secS = null;
    const h = location.hash.slice(1); if (h && document.getElementById(h)) setTimeout(() => scrollToId(h, 1.6), 100);
  }

  /* ---------- Mobile hero: centre the stacked name + copy ---------- */
  layoutHero() {
    const yb = $('yb'), ab = $('ab'), hc = $('hcopy'); if (!yb || !ab || !hc) return;
    const btns = hc.lastElementChild;
    if (!this.mobile) {
      if (this.heroM) { [yb, ab, hc].forEach((el) => { ['top', 'left', 'right', 'bottom', 'fontSize', 'textAlign', 'alignItems'].forEach((p) => (el.style[p] = '')); }); if (btns) btns.style.justifyContent = ''; this.heroM = false; }
      return;
    }
    this.heroM = true; const W = innerWidth, H = innerHeight;
    [yb, ab].forEach((el) => { el.style.fontSize = 'min(25vw,15vh)'; el.style.right = 'auto'; el.style.bottom = 'auto'; });
    hc.style.textAlign = 'center'; hc.style.alignItems = 'center'; if (btns) btns.style.justifyContent = 'center';
    const yh = yb.offsetHeight, ah = ab.offsetHeight, ch = hc.offsetHeight, g1 = 2, g2 = Math.max(24, H * 0.04), tot = yh + g1 + ah + g2 + ch;
    const t0 = Math.max(84, (H - tot) / 2 + 20);
    yb.style.left = Math.round((W - yb.offsetWidth) / 2) + 'px'; yb.style.top = Math.round(t0) + 'px';
    ab.style.left = Math.round((W - ab.offsetWidth) / 2) + 'px'; ab.style.top = Math.round(t0 + yh + g1) + 'px';
    hc.style.left = Math.round((W - hc.offsetWidth) / 2) + 'px'; hc.style.top = Math.round(t0 + yh + g1 + ah + g2) + 'px';
  }

  /* ---------- One wheel tick = one item in pinned sections (toolkit, capabilities) ---------- */
  pinSnap(e, sec, n, pos) {
    if (!sec || this.phase !== 2 || store.get().menu || n < 2) return false;
    const b = sec.getBoundingClientRect(), H = innerHeight, span = Math.max(1, b.height - H), dir = e.deltaY > 0 ? 1 : -1;
    const inPin = b.top <= 4 && b.bottom >= H - 4, enterTop = dir > 0 && b.top > 4 && b.top < H * 0.6, enterBot = dir < 0 && b.bottom < H - 4 && b.bottom > H * 0.4;
    if (!inPin && !enterTop && !enterBot) return false;
    const p = Math.min(1, Math.max(0, -b.top / span)); let cur = 0, bd = 1e9;
    for (let i = 0; i < n; i++) { const d = Math.abs(pos(i) - p); if (d < bd) { bd = d; cur = i; } }
    const nx = enterTop ? 0 : enterBot ? n - 1 : cur + dir;
    if (nx < 0 || nx > n - 1) return false;
    if (!enterTop && !enterBot && nx === cur) return false;
    e.preventDefault(); e.stopPropagation();
    const now = performance.now(), ad = Math.abs(e.deltaY), gap = now - (this.lastWheelT || 0), prevAd = this.lastAd || 0; this.lastWheelT = now; this.lastAd = ad;
    if (this.capLock || ad < 3) return true;
    if (now - (this.capUnlockT || 0) < 300 && gap < 50 && ad <= prevAd * 1.1) return true; // swallow trackpad inertia
    this.capLock = true;
    const yy = Math.round(b.top + window.scrollY + span * pos(nx));
    if (this.lenis) this.lenis.scrollTo(yy, { duration: this.rm ? 0.25 : 0.5, easing: (x) => 1 - Math.pow(1 - x, 3), force: true }); else window.scrollTo({ top: yy, behavior: 'smooth' });
    clearTimeout(this.capT); this.capT = setTimeout(() => { this.capLock = false; this.capUnlockT = performance.now(); }, this.rm ? 220 : 340);
    return true;
  }
  onWheel(e) {
    const ns = this.nSkills, nc = this.nCaps;
    if (!this.mobile && this.pinSnap(e, $('skSec'), ns, (i) => (i + 0.5) / ns)) return;
    this.pinSnap(e, $('capSec'), nc, (i) => i / (nc - 1));
  }

  /* ---------- Section updaters ---------- */
  updateCaps(H, t) {
    const sec = $('capSec'), tr = $('capTrack'); if (!sec || !tr) return;
    const b = sec.getBoundingClientRect(); if (b.bottom < -H || b.top > H * 2) return;
    const p = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - H))), nc = this.nCaps;
    this.cpF = this.cpF == null ? p : this.cpF + (p - this.cpF) * 0.1; const f = this.cpF, rm = this.rm, ms = this.ms;
    if (!this.cpEls || !this.cpEls.length || !this.cpEls[0].isConnected) { this.cpEls = [...tr.querySelectorAll('[data-ccard]')]; this.cpSegs = [...sec.querySelectorAll('[data-cseg]')]; }
    const cs = this.cpEls; if (!cs.length) return;
    const step = cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : cs[0].offsetWidth, maxX = step * (cs.length - 1);
    const tx = -f * maxX; tr.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,0,0)';
    this.capAct = Math.max(0, Math.min(nc - 1, Math.round(p * (nc - 1))));
    cs.forEach((el, i) => {
      const d = (i * step + tx) / Math.max(1, step), ad = Math.min(1.4, Math.abs(d));
      el.style.transform = rm ? 'none' : 'rotateY(' + (-d * 10).toFixed(2) + 'deg) scale(' + (1 - ad * 0.1).toFixed(4) + ')';
      el.style.opacity = (1 - Math.min(1, ad) * 0.6).toFixed(3);
    });
    (this.cpSegs || []).forEach((el, i) => { el.style.transform = 'scaleX(' + Math.min(1, Math.max(0, f * (nc - 1) - i + 1)).toFixed(4) + ')'; });
    if (b.top > H || b.bottom < 0) return;
    // Animated card illustrations
    const tt = rm ? 0 : t, q = (x) => sec.querySelectorAll(x);
    q('[data-vpar]').forEach((el) => { if (!rm) el.style.transform = 'translate3d(' + (ms.x * 12).toFixed(1) + 'px,' + (-ms.y * 8).toFixed(1) + 'px,0)'; });
    q('[data-vbar]').forEach((el) => { const k = +el.dataset.vbar; el.style.transform = 'scaleX(' + (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tt * 1.3 + k * 1.1))).toFixed(3) + ')'; });
    q('[data-vblk]').forEach((el) => { const k = +el.dataset.vblk; el.style.opacity = (0.5 + 0.5 * Math.sin(tt * 1.6 + k * 2)).toFixed(3); });
    const typ = '<App />'; q('[data-vtype]').forEach((ty) => { const c = (tt % 3.2) / 3.2, n = Math.min(typ.length, Math.floor(c * 1.6 * typ.length)); ty.textContent = rm ? typ : typ.slice(0, n); });
    q('[data-vcaret]').forEach((ca) => { ca.style.opacity = (Math.floor(tt * 2) % 2) ? '0' : '1'; });
    q('[data-vpath]').forEach((pth) => {
      const root = pth.closest('[data-vpar]'), dot = root.querySelector('[data-vdot]'), box = root.querySelector('[data-vbox]');
      const c = (tt % 2.6) / 2.6, u = c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2, pt = pth.getPointAtLength(pth.getTotalLength() * u);
      if (dot) { dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); }
      if (box && box.parentElement) box.style.transform = 'translateX(' + (u * (box.parentElement.offsetWidth - 20)).toFixed(1) + 'px)';
    });
    q('[data-vcube]').forEach((cube) => { const deg = (tt * 32) % 360; cube.style.transform = 'rotateX(-24deg) rotateY(' + deg.toFixed(1) + 'deg)'; const dg = cube.closest('[data-vpar]').querySelector('[data-vdeg]'); if (dg) dg.textContent = Math.round(deg); });
    q('[data-vlayer]').forEach((el) => { const k = +el.dataset.vlayer; el.style.transform = 'translateZ(' + (k * 26 + Math.sin(tt * 1.4 + k * 0.7) * 8).toFixed(1) + 'px)'; });
  }

  updateDrum(H) {
    if (this.mobile) return;
    const sec = $('skSec'), drum = $('drum'); if (!sec || !drum) return;
    const b = sec.getBoundingClientRect(); if (b.bottom < -H || b.top > H * 2) return;
    const n = this.nSkills, ang = 360 / n, rad = (0.55 / Math.tan(Math.PI / n)).toFixed(3);
    const p = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - H))), tgt = p * (n - 0.001) - 0.5;
    this.drF = this.drF == null ? tgt : this.drF + (tgt - this.drF) * 0.3; if (Math.abs(tgt - this.drF) < 0.002) this.drF = tgt;
    const f = Math.max(0, Math.min(n - 1, this.drF)), ms = this.ms, rm = this.rm;
    drum.style.transform = 'translateZ(-' + rad + 'em) rotateX(' + (f * ang).toFixed(3) + 'deg)' + (rm ? '' : ' rotateY(' + (ms.x * 7).toFixed(2) + 'deg)');
    if (!this.drEls || !this.drEls.length || !this.drEls[0].isConnected) this.drEls = [...drum.querySelectorAll('[data-drum]')];
    const act = Math.round(f);
    this.drEls.forEach((el, i) => {
      const d = Math.abs(i - f), on = i === act;
      el.style.opacity = Math.max(0, 1 - d * 0.28).toFixed(3); el.style.color = on ? '#F5F5F2' : 'transparent';
      el.style.webkitTextStrokeColor = on ? 'rgba(245,245,242,0)' : 'rgba(245,245,242,' + Math.max(0.12, 0.6 - d * 0.12).toFixed(2) + ')';
    });
    const gh = $('tkGhost'); if (gh && !rm) gh.style.transform = 'translate3d(' + (-p * 60 + 10).toFixed(2) + 'vw,0,0)';
  }

  updateRise(H, dt) {
    if (!this.riseEls || this.frame % 60 === 0) this.riseEls = [...document.querySelectorAll('[data-rise]')];
    if (!this.rm) this.riseEls.forEach((el) => {
      const b = el.getBoundingClientRect(); if (b.top > H * 1.2 || b.bottom < -H * 0.2) return;
      const k = Math.min(1, Math.max(0, (H - b.top) / (H * 0.55))), e = 1 - Math.pow(1 - k, 3);
      el.style.transform = 'translate3d(0,' + ((1 - e) * 90).toFixed(1) + 'px,0) scale(' + (0.94 + e * 0.06).toFixed(4) + ')'; el.style.opacity = (0.12 + e * 0.88).toFixed(3);
    });
    // Testimonials autoplay + progress bars
    const ts = $('tSec'); if (!ts) return;
    const b = ts.getBoundingClientRect(), vis = b.top < H * 0.8 && b.bottom > H * 0.2, dur = testimonials.autoplaySeconds || 7;
    if (vis && !this.tHover && !this.rm) { this.tT += dt; if (this.tT > dur) { this.tT = 0; store.set((s) => ({ tIdx: (s.tIdx + 1) % this.nT })); } }
    if (!this.tBars || !this.tBars.length || !this.tBars[0].isConnected) this.tBars = [...document.querySelectorAll('[data-tbar]')];
    const ti = store.get().tIdx;
    this.tBars.forEach((el, i) => { el.style.transform = 'scaleX(' + (i < ti ? 1 : i === ti ? Math.min(1, this.tT / dur) : 0).toFixed(3) + ')'; });
  }

  updateCards(H) {
    if (!this.pCards || !this.pCards.length || !this.pCards[0].isConnected) this.pCards = [...document.querySelectorAll('[data-pcard]')];
    const cards = this.pCards;
    cards.forEach((el, i) => {
      const nx = cards[i + 1]; let k = 0;
      if (nx) { const a = el.getBoundingClientRect(), b = nx.getBoundingClientRect(); if (a.bottom < -50 || a.top > H) return; k = Math.min(1, Math.max(0, (a.bottom - b.top) / Math.max(1, a.height))); }
      el.style.transform = this.rm ? 'none' : 'scale(' + (1 - k * 0.07).toFixed(4) + ')'; el.style.filter = 'brightness(' + (1 - k * 0.55).toFixed(3) + ')';
    });
  }

  /* ---------- Scroll → scene mapping ---------- */
  measure() {
    const H = innerHeight; this.maxY = Math.max(1, document.documentElement.scrollHeight - H);
    const els = [...document.querySelectorAll('main > section[data-scene]')];
    const s = [0];
    for (let i = 1; i < els.length; i++) { const top = els[i].getBoundingClientRect().top + window.scrollY; s.push(Math.max(s[i - 1] + 1, top - H * 0.5)); }
    this.secS = s; this.scenes = els.map((el) => +el.dataset.scene); this.labels = els.map((el) => el.dataset.label);
    const hero = document.getElementById('intro'); this.heroH = hero ? hero.offsetHeight : H * 1.7;
  }
  mapScroll(y) {
    const s = this.secS; if (!s) return { i: 0, p: 0, b: 0 };
    const n = s.length; let i = 0; while (i < n - 1 && y >= s[i + 1]) i++;
    const e = i < n - 1 ? s[i + 1] : Math.max(s[n - 1] + 1, this.maxY), p = Math.min(1, Math.max(0, (y - s[i]) / (e - s[i])));
    let b = 0; if (i < n - 1) { const W = WIN[this.scenes[i]] ?? 0.55; b = Math.min(1, Math.max(0, (p - (1 - W)) / W)); b = b * b * (3 - 2 * b); }
    return { i, p, b };
  }

  loop(now) {
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000), t = (now - this.t0) / 1000; this.last = now;
    if (this.lenis) this.lenis.raf(now);
    const H = innerHeight, y = window.scrollY, vel = y - this.lastY; this.lastY = y;
    const st = store.get();
    if (!this.secS || ++this.frame % 60 === 0) { this.measure(); this.layoutHero(); }

    if (this.phase === 0) {
      const tgt = Math.min(this.ready3 ? 1 : 0.86, (now - this.t0) / 2600);
      this.preP += (tgt - this.preP) * 0.07; if (tgt >= 1 && this.preP > 0.997) this.preP = 1;
      this.updatePre();
      if (this.preP >= 1) this.startIntro(now);
    } else if (this.phase === 1) {
      this.introT = Math.min(1, (now - this.introStart) / (this.rm ? 500 : 2800));
      if (this.introT >= 1) this.endIntro();
    }
    const map = this.mapScroll(y);

    // Hero layers (fixed, emulated sticky); name words drift apart on scroll
    const off = Math.max(0, y - (this.heroH - H)), hv = off < H * 1.2 ? 'visible' : 'hidden';
    [$('hb'), $('hf')].forEach((el) => { if (el) { el.style.transform = `translate3d(0,${-off}px,0)`; el.style.visibility = hv; } });
    if (this.phase === 2 && !this.rm) {
      const k = this.mobile ? 0.1 : 0.28, sc = 1 + Math.min(y, H) / H * 0.06, yb = $('yb'), ab = $('ab'), hc = $('hcopy');
      if (yb) yb.style.transform = `translate3d(${-y * k}px,0,0) scale(${sc})`;
      if (ab) ab.style.transform = `translate3d(${y * k}px,0,0) scale(${sc})`;
      if (hc) hc.style.opacity = Math.max(0, 1 - y / (H * 0.45));
    }
    const cue = $('cue'); if (cue) cue.style.transform = `translateY(${((t * 0.6) % 1) * 62 - 14}px)`;

    // Progress rail + header section ticker
    const pr = y / Math.max(1, this.maxY || 1), prog = $('prog'), progN = $('progN');
    if (prog) prog.style.transform = `scaleY(${pr})`;
    if (progN) progN.textContent = String(Math.round(pr * 100)).padStart(3, '0');
    const secI = map.b > 0.5 ? map.i + 1 : map.i, secT = $('secT');
    if (secI !== this.lastSec && secT && this.labels && this.labels[secI]) {
      this.lastSec = secI; const total = String(this.labels.length).padStart(2, '0');
      secT.textContent = `${String(secI + 1).padStart(2, '0')} / ${total} — ${this.labels[secI]}`; delete secT.dataset.txt; scramble(secT, 500);
    }

    // About statement: words light up with scroll
    if (!this.rm && this.words) this.words.forEach((w) => {
      const b = w.el.getBoundingClientRect(), f = Math.min(1, Math.max(0, (H * 0.88 - b.top) / (b.height + H * 0.4))), n = Math.round(f * w.spans.length);
      if (n !== w.lit) { w.lit = n; w.spans.forEach((s, i) => { s.style.opacity = i < n ? '1' : '0.14'; }); }
    });

    // Work: project nearest to centre
    let best = st.proj, bd = 1e9;
    document.querySelectorAll('[data-proj]').forEach((el, i) => { const b = el.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - H / 2); if (d < bd) { bd = d; best = i; } });
    const ms = this.ms, mo = this.mouse; ms.x += (mo.x - ms.x) * 0.07; ms.y += (mo.y - ms.y) * 0.07;

    this.updateCards(H); this.updateRise(H, dt); this.updateDrum(H); this.updateCaps(H, t);

    // Process step + timeline fill
    let step = st.step; const ps = $('procSec');
    if (ps) {
      const b = ps.getBoundingClientRect(), span = Math.max(1, b.height - H), p = Math.min(1, Math.max(0, -b.top / span)), n = this.nSteps;
      step = this.mobile ? 0 : Math.min(n - 1, Math.floor(p * n));
      const pf = $('pfill'); if (pf) pf.style.transform = 'scaleX(' + Math.min(1, Math.max(0, (p * n - 0.5) / (n - 1))).toFixed(4) + ')';
    }
    const cap = this.capAct != null ? this.capAct : st.cap;
    let auto = st.autoSkill; const skS = $('skSec');
    if (skS) { const b = skS.getBoundingClientRect(); if (b.top < H && b.bottom > 0) auto = Math.min(this.nSkills - 1, Math.floor(Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - H))) * (this.nSkills - 0.001))); }
    store.set({ proj: best, step, autoSkill: auto, cap });

    // Footer marquee (auto + drag + scroll velocity)
    const mi = $('marqIn');
    if (mi) {
      this.marqX -= (this.rm ? 0.3 : 0.8) + Math.min(16, Math.abs(vel) * 0.3); const w = mi.scrollWidth / 2;
      if (w > 0) { while (this.marqX < -w) this.marqX += w; while (this.marqX > 0) this.marqX -= w; }
      mi.style.transform = `translate3d(${this.marqX}px,0,0)`;
    }

    // Cursor: dot + trailing ring with labels
    if (this.fine) {
      const cs = this.cs, dot = $('dot'), ring = $('ring'), lab = $('ringL');
      cs.dx += (mo.px - cs.dx) * 0.55; cs.dy += (mo.py - cs.dy) * 0.55; cs.rx += (mo.px - cs.rx) * 0.16; cs.ry += (mo.py - cs.ry) * 0.16;
      dot.style.transform = `translate3d(${cs.dx}px,${cs.dy}px,0)`; ring.style.transform = `translate3d(${cs.rx}px,${cs.ry}px,0)`;
      if (cs.mode !== cs.applied) {
        cs.applied = cs.mode; const big = cs.mode === 'view' || cs.mode === 'drag' || cs.mode === 'open', sz = big ? 92 : cs.mode === 'link' ? 58 : 34;
        ring.style.width = ring.style.height = sz + 'px'; ring.style.margin = `${-sz / 2}px 0 0 ${-sz / 2}px`;
        ring.style.background = big ? '#F5F5F2' : 'transparent'; ring.style.borderColor = big ? '#F5F5F2' : cs.mode === 'link' ? 'rgba(77,124,254,0.9)' : 'rgba(245,245,242,0.5)';
        lab.textContent = big ? cs.mode.toUpperCase() : ''; dot.style.opacity = big ? 0 : 1;
      }
    }

    // Background tone follows scenes (and the active project inside Work)
    const sc = this.scenes || [0], sA = sc[map.i] ?? 0, sB = sc[Math.min(sc.length - 1, map.i + 1)] ?? sA;
    let tgtBg = BG[sA].map((v, j) => v + (BG[sB][j] - v) * map.b);
    if (sA === 2 && map.b < 0.5 && projects.items[store.get().proj]) tgtBg = projects.items[store.get().proj].tone || tgtBg;
    this.bgS = this.bgS.map((v, j) => v + (tgtBg[j] - v) * 0.05);
    const bgc = `rgb(${this.bgS.map(Math.round).join(',')})`; if (bgc !== this.bgStr) { this.bgStr = bgc; document.body.style.backgroundColor = bgc; }

    this.ctaS += (this.ctaHover - this.ctaS) * 0.06;
    if (this.scene3) this.scene3.update(this, dt, t, y, vel, map);
  }
}
