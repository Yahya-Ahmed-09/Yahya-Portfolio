import * as THREE from 'three';
import { buildFormations } from './formations';
import { vertexShader, fragmentShader } from './shaders';
import { store } from '@/lib/store';
import site from '@/content/site.json';

// Per scene (see content/sections.json "scene"): formation index used by that section.
// Scene 4 (capabilities) cycles formations 5-8 with the active card.
const SCENE_FORMATION = [1, 2, 3, 4, 5, 9, 10, 11];
// Per scene pose: x, y, z, rotX, rotY, scale, spin, intensity
const KP = [
  [1.4, -0.1, 0, 0.1, -0.25, 1.0, 0, 1.25],
  [3.1, -0.2, -0.5, 0.05, -0.35, 0.7, 0, 0.75],
  [1.5, 0, -2, 0.15, 0, 1.2, 0, 0.55],
  [2.8, 0.55, -0.5, 0.25, 0, 0.72, 0.12, 0],
  [0, -0.2, 0, 0.15, 0, 0.5, 0.18, 0],
  [3.3, -1.2, -0.5, 0.1, -0.3, 0.48, 0, 0.8],
  [0, -0.2, -1.5, 0.35, 0, 0.95, 0.12, 0.6],
  [3.3, -0.2, -0.5, 0, -0.3, 0.45, 0, 1.0]
];
// Which formations auto-spin (1) vs. sway facing camera (0).
const SPIN = [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0];
const MOODS = { Electric: [0x4d7cfe, 0x815bff], Cyan: [0x45e6ff, 0x4d7cfe], Mono: [0xd8d8e0, 0x9a9aa6] };

export class ParticleScene {
  constructor(canvas, mobile) {
    const N = mobile ? 7000 : 16000, R = Math.random;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0); renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.05, 80); camera.position.set(0, 0, 9);
    const { F, aG, cC } = buildFormations(N);
    this.F = F; this.cC = cC;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const pA = new THREE.BufferAttribute(new Float32Array(F[0]), 3), pB = new THREE.BufferAttribute(new Float32Array(F[1]), 3);
    geo.setAttribute('pA', pA); geo.setAttribute('pB', pB);
    const aR = new Float32Array(N * 4), aArc = new Float32Array(N * 3), aSc = new Float32Array(N * 3);
    const unit = () => { let x, y, z, l; do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < 0.01); l = Math.sqrt(l); return [x / l, y / l, z / l]; };
    for (let i = 0; i < N; i++) {
      aR[i * 4] = 0.7 * (i / N) + 0.3 * R(); aR[i * 4 + 1] = R();
      const u = unit(), k = 0.4 + R() * 1.0, v = unit(), k2 = 1.2 + R() * 2.6;
      aArc[i * 3] = u[0] * k; aArc[i * 3 + 1] = u[1] * k; aArc[i * 3 + 2] = u[2] * k;
      aSc[i * 3] = v[0] * k2; aSc[i * 3 + 1] = v[1] * k2; aSc[i * 3 + 2] = v[2] * k2;
    }
    geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4)); geo.setAttribute('aArc', new THREE.BufferAttribute(aArc, 3));
    geo.setAttribute('aSc', new THREE.BufferAttribute(aSc, 3)); geo.setAttribute('aG', new THREE.BufferAttribute(aG, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1000);
    const cc = []; for (let c = 0; c < 12; c++) cc.push(new THREE.Vector3(cC[c * 3], cC[c * 3 + 1], cC[c * 3 + 2]));

    const mat = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uB: { value: 0 }, uT: { value: 0 }, uIA: { value: 0 }, uIB: { value: 1 }, uScat: { value: 0 }, uCta: { value: 0 }, uVel: { value: 0 },
        uSize: { value: mobile ? 3.4 : 2.8 }, uPR: { value: renderer.getPixelRatio() }, uHit: { value: new THREE.Vector3(99, 99, 0) }, uHitOn: { value: 0 },
        uCE: { value: new Array(12).fill(0) }, uCC: { value: cc }, uC1: { value: new THREE.Color(0x4d7cfe) }, uC2: { value: new THREE.Color(0x815bff) }, uInt: { value: 1 }
      }
    });
    const points = new THREE.Points(geo, mat); points.frustumCulled = false;
    const group = new THREE.Group(); group.add(points); scene.add(group);

    Object.assign(this, { renderer, scene, camera, mat, group, pA, pB, geo });
    this.ray = new THREE.Raycaster(); this.mv = new THREE.Vector2(); this.plane = new THREE.Plane(); this.hv = new THREE.Vector3(); this.nv = new THREE.Vector3();
    this.curA = 0; this.curB = 1; this.cE = new Float32Array(12); this.hitS = 0; this.crS = null; this.spinA = 0; this.morphT = 1; this.capShown = null; this.capPrev = 0; this.velS = 0;
  }

  resize(mobile) {
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2)); this.renderer.setSize(innerWidth, innerHeight, false);
    this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
  }

  dispose() { this.geo.dispose(); this.mat.dispose(); this.renderer.dispose(); }

  // e = Engine instance (reads phase, pointer, scroll map, flags)
  update(e, dt, t, y, vel, mapIn) {
    this.ySc = this.ySc == null ? y : this.ySc + (y - this.ySc) * (1 - Math.pow(1 - 0.035, dt * 60));
    const map = e.phase === 2 ? e.mapScroll(this.ySc) : mapIn;
    const st = store.get(), rm = e.rm, ms = e.ms, mo = e.mouse, mob = e.mobile, mf = rm ? 0 : 1, U = this.mat.uniforms, H = innerHeight;
    const scenes = e.scenes || [0], n = scenes.length, scA = scenes[map.i] ?? 0, scB = scenes[Math.min(n - 1, map.i + 1)] ?? scA;
    const capF = (c) => 5 + (c % 4);

    if (this.capShown == null) this.capShown = st.cap;
    if (st.cap !== this.capShown) { if (e.phase === 2 && scA === 4 && map.b < 0.05) { this.capPrev = this.capShown; this.morphT = 0; } this.capShown = st.cap; }
    if (this.morphT < 1) this.morphT = Math.min(1, this.morphT + dt * 0.55);
    const sf = (sc) => sc === 4 ? capF(this.capShown) : SCENE_FORMATION[sc] ?? 1;

    let A, B, b, ie = 1;
    if (e.phase < 2) { const x = e.phase === 0 ? 0 : e.introT; ie = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; A = 0; B = 1; b = e.phase === 0 ? Math.min(1, e.preP * 1.15) : 1; if (e.phase === 0) ie = 0; }
    else if (scA === 4 && map.b < 0.001 && this.morphT < 1) { A = capF(this.capPrev); B = capF(this.capShown); b = this.morphT; }
    else { A = sf(scA); B = sf(scB); b = map.b; }
    if (A !== this.curA) { this.pA.copyArray(this.F[A]); this.pA.needsUpdate = true; this.curA = A; }
    if (B !== this.curB) { this.pB.copyArray(this.F[B]); this.pB.needsUpdate = true; this.curB = B; }

    let s;
    if (e.phase < 2) { const L = [0, 0.15, 0, 0, 0, 1.05, 0, 1.25]; s = L.map((v, k) => v + (KP[0][k] - v) * ie); }
    else { const ka = KP[scA] || KP[0], kb = KP[scB] || ka; s = ka.map((v, k) => v + (kb[k] - v) * map.b); }
    if (mob) { s[0] *= 0.15; s[1] = s[1] * 0.4 + (e.phase === 2 && y > H * 0.5 ? 1.2 : (e.phase === 2 ? 0.9 : 0)); s[5] *= 0.62; s[7] *= (e.phase === 2 && y < H * 0.5 ? 0.6 : 1); }
    if (!this.crS || e.phase < 2) this.crS = s.slice();
    else { const k = 1 - Math.pow(1 - 0.08, dt * 60); for (let j = 0; j < 8; j++) this.crS[j] += (s[j] - this.crS[j]) * k; }
    const c = this.crS, g = this.group, camera = this.camera;

    camera.position.set(ms.x * 0.35 * mf, ms.y * 0.22 * mf, 9); camera.lookAt(0, 0, 0);
    const s3 = SPIN[A] * (1 - b) + SPIN[B] * b;
    this.spinA += dt * (c[6] + 0.1 + e.ctaS * 0.6) * s3 * (rm ? 0.3 : 1);
    if (s3 < 0.5) { const tw = Math.PI * 2, tg = Math.round(this.spinA / tw) * tw; this.spinA += (tg - this.spinA) * 0.03; }
    const sway = (1 - s3) * (rm ? 0 : 1);
    g.position.set(c[0], c[1] + Math.sin(t * 0.8) * 0.05 * mf, c[2]); g.scale.setScalar(Math.max(0.001, c[5]));
    g.rotation.set(c[3] - ms.y * 0.2 * mf + Math.sin(t * 0.33) * 0.06 * sway, c[4] + this.spinA + ms.x * 0.3 * mf + Math.sin(t * 0.4) * 0.3 * sway, 0);
    g.updateMatrixWorld(true); camera.updateMatrixWorld(true);

    // Mouse pushes particles away
    let hitOn = 0;
    if (!rm && e.fine && e.phase === 2) {
      this.ray.setFromCamera(this.mv.set(mo.x, mo.y), camera); this.nv.set(0, 0, 1); this.plane.setFromNormalAndCoplanarPoint(this.nv, g.position);
      const h = this.ray.ray.intersectPlane(this.plane, this.hv); if (h) { g.worldToLocal(h); U.uHit.value.copy(h); hitOn = 1; }
    }
    this.hitS += (hitOn - this.hitS) * 0.08; U.uHitOn.value = this.hitS;

    const wC = (A === 4 ? 1 - b : 0) + (B === 4 ? b : 0);
    const lit = st.skill >= 0 ? st.skill % 12 : (wC > 0.5 ? st.autoSkill % 12 : -1);
    for (let k = 0; k < 12; k++) { this.cE[k] += ((k === lit ? 1 : 0) - this.cE[k]) * 0.1; U.uCE.value[k] = this.cE[k]; }

    const q = e.phase === 2 ? (scA === 5 ? Math.min(1, map.p / 0.8) : (scA > 5 ? 1 : 0)) : 1, qe = q * q * (3 - 2 * q);
    const mood = MOODS[site.settings?.particleMood] || MOODS.Electric;
    U.uC1.value.setHex(mood[0]); U.uC2.value.setHex(mood[1]);
    U.uB.value = b; U.uIA.value = A; U.uIB.value = B; U.uT.value = rm ? t * 0.15 : t; U.uScat.value = 1 - qe; U.uCta.value = e.ctaS;
    this.velS += (Math.min(1, Math.abs(vel) * 0.02) - this.velS) * 0.1; U.uVel.value = rm ? 0 : this.velS;
    U.uInt.value = c[7] * (site.settings?.particleGlow === 'Bright' ? 1.45 : 1) * (e.phase === 0 ? 0.4 + e.preP * 0.6 : 1);
    U.uPR.value = this.renderer.getPixelRatio();
    this.renderer.render(this.scene, camera);
  }
}
