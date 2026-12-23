// DOM text effects used across sections.
const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+*';

export function scramble(el, dur = 700) {
  if (!el || !el.firstChild || el.firstChild.nodeType !== 3) return;
  const node = el.firstChild, txt = el.dataset.txt || (el.dataset.txt = node.nodeValue), t0 = performance.now();
  cancelAnimationFrame(el._sr);
  const f = (now) => {
    const p = Math.min(1, (now - t0) / dur), n = Math.floor(p * txt.length);
    let out = '';
    for (let i = 0; i < txt.length; i++) { const c = txt[i]; out += (i < n || c === ' ') ? c : CH[(Math.random() * CH.length) | 0]; }
    node.nodeValue = out;
    if (p < 1) el._sr = requestAnimationFrame(f);
  };
  el._sr = requestAnimationFrame(f);
}

export function split(el) {
  if (el._split) return el._split;
  const txt = el.textContent; el.textContent = '';
  el._split = [...txt].map((c) => {
    const s = document.createElement('span');
    s.textContent = c === ' ' ? '\u00A0' : c; s.style.display = 'inline-block'; el.appendChild(s); return s;
  });
  return el._split;
}

export function hideChars(el) { split(el).forEach((s) => { s.style.transition = 'none'; s.style.transform = 'translateY(115%)'; }); }

export function showChars(el, delay = 0) {
  (el._split || []).forEach((s, i) => { s.style.transition = `transform 1.2s cubic-bezier(.19,1,.22,1) ${delay + i * 0.028}s`; s.style.transform = 'translateY(0)'; });
}

// Rolling odometer for numbers: <span data-odo="40" data-suf="+">
export function buildOdo(el) {
  const v = el.dataset.odo, suf = el.dataset.suf || '';
  el.textContent = ''; el.style.display = 'inline-flex'; el._odo = [];
  [...v].forEach((d) => {
    const w = document.createElement('span'); w.style.cssText = 'display:inline-block;height:1em;overflow:hidden;line-height:1';
    const inner = document.createElement('span'); inner.style.cssText = 'display:flex;flex-direction:column;transition:transform 2s cubic-bezier(.19,1,.22,1)';
    for (let k = 0; k < 10; k++) { const s = document.createElement('span'); s.textContent = k; s.style.cssText = 'display:block;height:1em;line-height:1'; inner.appendChild(s); }
    w.appendChild(inner); el.appendChild(w); el._odo.push([inner, +d]);
  });
  if (suf) { const s = document.createElement('span'); s.textContent = suf; s.style.color = '#4D7CFE'; el.appendChild(s); }
}

export function rollOdo(el) {
  (el._odo || []).forEach(([inner, d], i) => { inner.style.transitionDelay = (i * 0.15) + 's'; inner.style.transform = `translateY(${-d}em)`; });
}
