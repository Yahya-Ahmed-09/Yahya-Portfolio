// Animated illustrations for capability cards. The engine animates elements tagged data-v*.
const border = (c) => `1px solid ${c}`;

function Browser() {
  return (
    <div data-vpar="1" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
      <div style={{ width: '78%', maxWidth: 380, aspectRatio: '16/11', border: border('rgba(245,245,242,0.25)'), borderRadius: 10, background: '#0E0E12', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ height: 26, borderBottom: border('rgba(245,245,242,0.12)'), display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px' }}>
          {['#4D7CFE', 'rgba(245,245,242,0.3)', 'rgba(245,245,242,0.3)'].map((c, i) => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: c, display: 'block' }} />)}
        </div>
        <div style={{ flex: 1, padding: 14, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <span data-vbar="0" style={{ height: 14, borderRadius: 3, background: '#F5F5F2', transformOrigin: 'left', display: 'block' }} />
            {[1, 2, 3].map((k) => <span key={k} data-vbar={k} style={{ height: 7, borderRadius: 3, background: 'rgba(245,245,242,0.3)', transformOrigin: 'left', display: 'block' }} />)}
            <span style={{ marginTop: 6, width: '44%', height: 18, borderRadius: 9, background: '#4D7CFE', display: 'block' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 8 }}>
            <span data-vblk="0" style={{ borderRadius: 5, border: border('rgba(77,124,254,0.6)'), background: 'rgba(77,124,254,0.12)', display: 'block' }} />
            <span data-vblk="1" style={{ borderRadius: 5, border: border('rgba(245,245,242,0.2)'), display: 'block' }} />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.04em', color: 'var(--soft)', display: 'flex', alignItems: 'center', gap: 2 }}>
        <span className="accent">&gt;</span>&nbsp;<span data-vtype="1">&lt;App /&gt;</span><span data-vcaret="1" style={{ width: 7, height: 14, background: '#4D7CFE', display: 'block' }} />
      </div>
    </div>
  );
}

function Bezier() {
  return (
    <div data-vpar="1" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
      <svg viewBox="0 0 300 200" style={{ width: '78%', maxWidth: 380, overflow: 'visible' }}>
        <line x1="20" y1="180" x2="280" y2="180" stroke="rgba(245,245,242,0.2)" />
        <line x1="20" y1="180" x2="20" y2="20" stroke="rgba(245,245,242,0.2)" />
        <line x1="20" y1="180" x2="140" y2="180" stroke="rgba(77,124,254,0.5)" strokeDasharray="3 4" />
        <line x1="280" y1="20" x2="160" y2="20" stroke="rgba(77,124,254,0.5)" strokeDasharray="3 4" />
        <circle cx="140" cy="180" r="4" fill="#4D7CFE" />
        <circle cx="160" cy="20" r="4" fill="#4D7CFE" />
        <path data-vpath="1" d="M20 180 C 140 180, 160 20, 280 20" fill="none" stroke="#F5F5F2" strokeWidth="2" />
        <circle data-vdot="1" cx="20" cy="180" r="7" fill="#F5F5F2" />
      </svg>
      <div style={{ width: '78%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ position: 'relative', height: 30, borderBottom: border('rgba(245,245,242,0.15)') }}>
          <span data-vbox="1" style={{ position: 'absolute', left: 0, bottom: 6, width: 20, height: 20, borderRadius: 4, background: '#4D7CFE', display: 'block' }} />
        </div>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.08em' }}>cubic-bezier(.77, 0, .18, 1)</span>
      </div>
    </div>
  );
}

function Cube() {
  const face = { position: 'absolute', inset: 0, border: '1px solid #4D7CFE', background: 'rgba(77,124,254,0.06)' };
  const faces = ['translateZ(75px)', 'rotateY(180deg) translateZ(75px)', 'rotateY(90deg) translateZ(75px)', 'rotateY(-90deg) translateZ(75px)', 'rotateX(90deg) translateZ(75px)', 'rotateX(-90deg) translateZ(75px)'];
  return (
    <div data-vpar="1" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, perspective: 900 }}>
      <div data-vcube="1" style={{ position: 'relative', width: 150, height: 150, transformStyle: 'preserve-3d' }}>
        {faces.map((t) => <div key={t} style={{ ...face, transform: t }} />)}
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 40, height: 40, margin: '-20px 0 0 -20px', border: '1px solid #F5F5F2', transform: 'rotateX(45deg) rotateZ(45deg)' }} />
      </div>
      <span style={{ width: 150, height: 18, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(77,124,254,0.35), rgba(77,124,254,0))', display: 'block' }} />
      <span className="mono" style={{ fontSize: 11, letterSpacing: '0.08em' }}>rotateY(<span data-vdeg="1" style={{ color: '#F5F5F2' }}>0</span>deg)</span>
    </div>
  );
}

function Layers() {
  const L = [['SEO', 'rgba(245,245,242,0.3)', 'rgba(245,245,242,0.3)'], ['MEDIA', 'rgba(245,245,242,0.3)', 'rgba(245,245,242,0.3)'], ['CONTENT', 'rgba(245,245,242,0.45)', 'rgba(245,245,242,0.45)'], ['THEME', '#4D7CFE', '#4D7CFE']];
  return (
    <div data-vpar="1" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: 200, height: 130, transform: 'rotateX(58deg) rotateZ(-40deg)', transformStyle: 'preserve-3d' }}>
        {L.map(([t, b, c], k) => (
          <div key={t} data-vlayer={k} style={{ position: 'absolute', left: 0, top: 0, width: 200, height: 130, border: border(b), borderRadius: 10, background: 'rgba(14,14,18,0.85)', display: 'flex', flexDirection: 'column', gap: 8, padding: 14, boxSizing: 'border-box' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', color: c }}>{t}</span>
            <span style={{ width: '70%', height: 6, borderRadius: 3, background: 'rgba(245,245,242,0.25)', display: 'block' }} />
            <span style={{ width: '50%', height: 6, borderRadius: 3, background: 'rgba(245,245,242,0.15)', display: 'block' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const VISUALS = { browser: Browser, bezier: Bezier, cube: Cube, layers: Layers };

export default function CapabilityVisual({ type }) {
  const V = VISUALS[type] || Browser;
  return <V />;
}
