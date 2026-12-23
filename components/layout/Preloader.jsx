'use client';
const E = 'cubic-bezier(.77,0,.18,1)';
const Digit = ({ k }) => (
  <span style={{ display: 'inline-block', height: '1em', overflow: 'hidden' }}>
    <span data-pd={k} style={{ display: 'flex', flexDirection: 'column', transition: 'transform .6s cubic-bezier(.19,1,.22,1)' }}>
      {Array.from({ length: 10 }, (_, d) => <span key={d} style={{ display: 'block', height: '1em', lineHeight: 1 }}>{d}</span>)}
    </span>
  </span>
);

// Particles form the </> tag on the canvas above these curtains; the counter sits bottom-right.
export default function Preloader() {
  return (
    <div data-ref="pre" style={{ position: 'fixed', inset: 0, zIndex: 95, pointerEvents: 'none' }}>
      <div data-curtain="0" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '50.5%', background: '#050505', transition: `transform 1.25s ${E}` }} />
      <div data-curtain="1" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '50.5%', background: '#050505', transition: `transform 1.25s ${E}` }} />
      <div data-ref="preN" style={{ position: 'absolute', right: 'clamp(20px,3.4vw,56px)', bottom: 'clamp(16px,3vh,40px)', display: 'flex', alignItems: 'flex-end', gap: 10, transition: `opacity .5s, transform .8s ${E}` }}>
        <span style={{ display: 'flex', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(64px,10vw,180px)', lineHeight: 1, letterSpacing: '-0.03em', color: '#F5F5F2' }}>
          <Digit k={0} /><Digit k={1} /><Digit k={2} />
        </span>
        <span className="mono" style={{ fontSize: 12, letterSpacing: '0.18em', paddingBottom: '1.4vw' }}>%</span>
      </div>
    </div>
  );
}
