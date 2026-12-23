// GLSL for the particle sculpture. Each particle morphs between two formations (pA → pB)
// with a staggered, arcing path; section-specific motion is weighted by formation index.
export const vertexShader = `
uniform float uB, uT, uIA, uIB, uScat, uCta, uVel, uSize, uPR, uHitOn;
uniform vec3 uHit; uniform float uCE[12]; uniform vec3 uCC[12]; uniform vec3 uC1; uniform vec3 uC2;
attribute vec3 pA; attribute vec3 pB; attribute vec4 aR; attribute vec3 aArc; attribute vec3 aSc; attribute float aG;
varying vec3 vCol; varying float vA;
float wf(float f, float ti) { return (abs(uIA - f) < 0.5 ? 1.0 - ti : 0.0) + (abs(uIB - f) < 0.5 ? ti : 0.0); }
void main() {
  float S = 0.35; float ti = clamp(uB * (1.0 + S) - aR.x * S, 0.0, 1.0); ti = ti * ti * (3.0 - 2.0 * ti);
  vec3 p = mix(pA, pB, ti) + aArc * sin(ti * 3.14159);
  float t = uT, r = aR.y;
  p += 0.012 * vec3(sin(t * 0.7 + r * 40.0 + p.y * 2.0), cos(t * 0.6 + r * 30.0 + p.z * 2.0), sin(t * 0.5 + r * 20.0 + p.x * 2.0));
  float wW = wf(2.0, ti), wC = wf(4.0, ti), wP = wf(9.0, ti), wY = wf(11.0, ti), wS = wf(1.0, ti), wR = wf(3.0, ti);
  p.z += wW * 0.08 * sin(p.x * 1.4 + p.y * 0.8 + t * 1.2);
  p *= 1.0 + wS * 0.015 * sin(t * 1.5);
  p.y += wR * 0.04 * sin(t * 1.2 + p.x * 0.8);
  int ci = int(aG + 0.5); float ce = uCE[ci] * wC * step(length(pB * ti + pA * (1.0 - ti) - uCC[ci]), 0.32); p += (p - uCC[ci]) * ce * 1.4;
  p += aSc * uScat * wP;
  p += normalize(aSc) * (uCta * wY * 0.14 * sin(r * 30.0 + t * 6.0) + uVel * 0.05 * sin(r * 50.0 + t * 9.0));
  vec2 d = p.xy - uHit.xy; float dl = length(d); p.xy += uHitOn * normalize(d + 0.0001) * 0.45 * exp(-dl * dl * 1.6);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float z = -mv.z;
  gl_PointSize = uSize * (0.5 + r * 0.9) * (1.0 + ce * 1.4) * uPR * (7.0 / max(z, 0.1));
  vec3 tint = mix(uC1, uC2, smoothstep(0.2, 0.9, r)); vCol = mix(tint, vec3(1.0), 0.55); vCol = mix(vCol, uC1 * 1.6, ce * 0.8);
  float tw = 0.75 + 0.25 * sin(t * 2.0 + r * 60.0);
  vA = tw * (0.6 + 0.4 * r) * clamp(1.0 - (z - 3.0) / 28.0, 0.12, 1.0) * smoothstep(0.4, 1.8, z) * (1.0 + ce);
}`;

export const fragmentShader = `
uniform float uInt; varying vec3 vCol; varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d); a = a * 0.6 + a * a * a * 0.8;
  float k = a * vA * uInt; gl_FragColor = vec4(vCol * k, k);
}`;
