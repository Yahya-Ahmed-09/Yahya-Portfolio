// Particle formations. Index → shape:
// 0 cloud · 1 </> (preloader + hero) · 2 browser UI (about) · 3 laptop+code (work)
// 4 icosahedron network (toolkit) · 5 { } · 6 bezier pen · 7 wire cubes · 8 stacked layers (capabilities 1-4)
// 9 terminal (process) · 10 wire globe (stats) · 11 "YA" monogram (testimonials / footer)
const R = Math.random;
const unit = () => { let x, y, z, l; do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < 0.01); l = Math.sqrt(l); return [x / l, y / l, z / l]; };
const gs = () => (R() + R() + R() - 1.5) / 1.5;

// Rasterise a 2D drawing and return its stroke pixels as centred points, scaled to width w.
function sampleDraw(draw, w) {
  try {
    const W = 800, H = 500, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d');
    cx.strokeStyle = '#fff'; cx.fillStyle = '#fff'; cx.lineWidth = 5; cx.lineCap = 'round'; cx.lineJoin = 'round'; draw(cx);
    const d = cx.getImageData(0, 0, W, H).data, raw = []; let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 100) { raw.push([x, y]); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const k = w / Math.max(1, x1 - x0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    return raw.map(([x, y]) => [(x - mx) * k, -(y - my) * k]);
  } catch (e) { return []; }
}

const rr = (cx, x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); cx.stroke(); };
const ln = (cx, a, b, c, d) => { cx.beginPath(); cx.moveTo(a, b); cx.lineTo(c, d); cx.stroke(); };
const dots = (cx, x0, y) => [0, 1, 2].forEach((k) => { cx.beginPath(); cx.arc(x0 + k * 34, y, 9, 0, 7); cx.stroke(); });
const mono = (cx, txt, px, x, y) => { cx.font = '500 ' + px + 'px "JetBrains Mono", monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineWidth = 6; cx.strokeText(txt, x, y); };

export function buildFormations(N) {
  const F = [], mk = () => new Float32Array(N * 3), put = (f, i, x, y, z) => { f[i * 3] = x; f[i * 3 + 1] = y; f[i * 3 + 2] = z; };
  const aG = new Float32Array(N), cC = new Float32Array(36);
  { const ph = (1 + Math.sqrt(5)) / 2, V = [[0,1,ph],[0,-1,ph],[0,1,-ph],[0,-1,-ph],[1,ph,0],[-1,ph,0],[1,-ph,0],[-1,-ph,0],[ph,0,1],[-ph,0,1],[ph,0,-1],[-ph,0,-1]], k = 2.2 / Math.sqrt(1 + ph * ph);
    V.forEach((v, c) => { cC[c * 3] = v[0] * k; cC[c * 3 + 1] = v[1] * k; cC[c * 3 + 2] = v[2] * k; }); }

  let f = mk(); for (let i = 0; i < N; i++) { const u = unit(), r = 4.2 * Math.cbrt(R()); put(f, i, u[0] * r, u[1] * r * 0.7, u[2] * r); } F.push(f);
  const F0 = f;
  // Extrude 2D points into a thin two-sided 3D slab.
  const ext = (pts, dep) => { const g = mk(); for (let i = 0; i < N; i++) { if (!pts.length) { put(g, i, F0[i * 3], F0[i * 3 + 1], F0[i * 3 + 2]); continue; } const p = pts[(R() * pts.length) | 0], q = R(), z = q < 0.42 ? -dep : q < 0.84 ? dep : (R() * 2 - 1) * dep; put(g, i, p[0] + gs() * 0.01, p[1] + gs() * 0.01, z + gs() * 0.01); } return g; };
  // Distribute particles along 3D edges.
  const edg = (E) => { const g = mk(); for (let i = 0; i < N; i++) { const e = E[(R() * E.length) | 0], t = R(); put(g, i, e[0] + (e[3] - e[0]) * t + gs() * 0.008, e[1] + (e[4] - e[1]) * t + gs() * 0.008, e[2] + (e[5] - e[2]) * t + gs() * 0.008); } return g; };

  F.push(ext(sampleDraw((cx) => mono(cx, '</>', 330, 400, 250), 5.2), 0.22));
  F.push(ext(sampleDraw((cx) => { rr(cx, 40, 40, 720, 420, 26); ln(cx, 40, 112, 760, 112); dots(cx, 92, 76); rr(cx, 260, 60, 300, 32, 16); rr(cx, 90, 160, 330, 42, 8); rr(cx, 90, 228, 250, 18, 6); rr(cx, 90, 264, 290, 18, 6); rr(cx, 90, 330, 150, 52, 26);
    rr(cx, 460, 160, 250, 250, 14); ln(cx, 460, 405, 555, 300); ln(cx, 555, 300, 615, 350); ln(cx, 615, 350, 708, 270); cx.beginPath(); cx.arc(640, 212, 20, 0, 7); cx.stroke(); }, 5.4), 0.12));
  F.push(ext(sampleDraw((cx) => { rr(cx, 170, 30, 460, 310, 18); rr(cx, 192, 52, 416, 266, 6); cx.beginPath(); cx.moveTo(90, 362); cx.lineTo(710, 362); cx.lineTo(760, 412); cx.lineTo(40, 412); cx.closePath(); cx.stroke(); ln(cx, 340, 387, 460, 387);
    [[0, 150], [1, 210], [1, 140], [2, 190], [2, 110], [1, 80], [0, 60], [0, 180]].forEach(([ind, len], k) => ln(cx, 225 + ind * 32, 88 + k * 28, 225 + ind * 32 + len, 88 + k * 28)); }, 5.8), 0.1));
  { const C = cC, IE = []; for (let p = 0; p < 12; p++) for (let q = p + 1; q < 12; q++) { const dx = C[p*3]-C[q*3], dy = C[p*3+1]-C[q*3+1], dz = C[p*3+2]-C[q*3+2]; if (Math.sqrt(dx*dx+dy*dy+dz*dz) < 2.4) IE.push([p, q]); }
    f = mk(); for (let i = 0; i < N; i++) { if (R() < 0.74) { const e = IE[(R() * IE.length) | 0], t = R(), p = e[0], q = e[1];
        put(f, i, C[p*3] + (C[q*3] - C[p*3]) * t + gs() * 0.006, C[p*3+1] + (C[q*3+1] - C[p*3+1]) * t + gs() * 0.006, C[p*3+2] + (C[q*3+2] - C[p*3+2]) * t + gs() * 0.006); aG[i] = t < 0.5 ? p : q; }
      else { const c = (R() * 12) | 0, u = unit(), r2 = R() < 0.5 ? 0.13 : 0.06 * Math.cbrt(R()); put(f, i, C[c*3] + u[0] * r2, C[c*3+1] + u[1] * r2, C[c*3+2] + u[2] * r2); aG[i] = c; } } F.push(f); }
  F.push(ext(sampleDraw((cx) => mono(cx, '{ }', 340, 400, 250), 4.8), 0.2));
  F.push(ext(sampleDraw((cx) => { cx.beginPath(); cx.moveTo(90, 390); cx.bezierCurveTo(260, 40, 520, 460, 700, 110); cx.stroke(); ln(cx, 90, 390, 260, 40); ln(cx, 700, 110, 520, 460);
    [[90, 390], [700, 110]].forEach(([x, y]) => { cx.strokeRect(x - 12, y - 12, 24, 24); }); [[260, 40], [520, 460]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 10, 0, 7); cx.stroke(); });
    cx.beginPath(); cx.moveTo(560, 250); cx.lineTo(560, 360); cx.lineTo(588, 334); cx.lineTo(608, 380); cx.lineTo(624, 372); cx.lineTo(604, 327); cx.lineTo(642, 327); cx.closePath(); cx.stroke(); }, 5.0), 0.14));
  const boxE = (sz, sy, ry, yo) => { const c = Math.cos(ry), sn = Math.sin(ry), P = []; for (let k = 0; k < 8; k++) { const x = (k & 1 ? 1 : -1) * sz, yy = (k & 2 ? 1 : -1) * sy + yo, z = (k & 4 ? 1 : -1) * sz; P.push([x * c - z * sn, yy, x * sn + z * c]); }
    const E = []; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const d = a ^ b; if (d === 1 || d === 2 || d === 4) E.push([...P[a], ...P[b]]); } return E; };
  F.push(edg(boxE(1.35, 1.35, 0, 0).concat(boxE(0.62, 0.62, Math.PI / 4, 0))));
  { const E = [], sq = (h, y) => { const P = [[-h, y, -h], [h, y, -h], [h, y, h], [-h, y, h]]; for (let k = 0; k < 4; k++) E.push([...P[k], ...P[(k + 1) % 4]]); };
    [-0.95, 0, 0.95].forEach((y) => { sq(1.55, y); sq(1.55, y); E.push([-1.1, y, -0.6, 0.6, y, -0.6]); E.push([-1.1, y, -0.1, 0.2, y, -0.1]); E.push([-1.1, y, 0.5, 1.0, y, 0.5]); }); F.push(edg(E)); }
  F.push(ext(sampleDraw((cx) => { rr(cx, 60, 50, 680, 400, 22); ln(cx, 60, 118, 740, 118); dots(cx, 108, 84); mono(cx, '>_', 170, 250, 290);
    ln(cx, 450, 210, 660, 210); ln(cx, 450, 255, 600, 255); ln(cx, 450, 300, 640, 300); ln(cx, 450, 345, 560, 345); }, 5.4), 0.12));
  { const E = [], Rg = 2.0, seg = (a, b) => E.push([a[0], a[1], a[2], b[0], b[1], b[2]]), sp = (la, lo) => [Rg * Math.cos(la) * Math.cos(lo), Rg * Math.sin(la), Rg * Math.cos(la) * Math.sin(lo)];
    [-60, -30, 0, 30, 60].forEach((d) => { const la = d * Math.PI / 180; for (let k = 0; k < 64; k++) seg(sp(la, k / 64 * Math.PI * 2), sp(la, (k + 1) / 64 * Math.PI * 2)); });
    for (let m = 0; m < 10; m++) { const lo = m / 10 * Math.PI * 2; for (let k = 0; k < 32; k++) seg(sp(-Math.PI / 2 + k / 32 * Math.PI, lo), sp(-Math.PI / 2 + (k + 1) / 32 * Math.PI, lo)); }
    for (let k = 0; k < 90; k++) { const a1 = k / 90 * Math.PI * 2, a2 = (k + 1) / 90 * Math.PI * 2, r2 = 2.75; seg([Math.cos(a1) * r2, Math.sin(a1) * 0.5, Math.sin(a1) * r2], [Math.cos(a2) * r2, Math.sin(a2) * 0.5, Math.sin(a2) * r2]); } F.push(edg(E)); }
  F.push(ext(sampleDraw((cx) => { cx.font = '600 300px "Clash Display", "Satoshi", sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineWidth = 5; cx.strokeText('YA', 400, 260); }, 5.6), 0.2));

  return { F, aG, cC };
}
