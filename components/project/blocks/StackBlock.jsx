import BlockLabel from './BlockLabel';
const pad2 = (n) => String(n).padStart(2, '0');

export default function StackBlock({ b }) {
  return (
    <div className="pj-row">
      <BlockLabel num={b.num} label={b.label} />
      <div className="pj-stack">
        {(b.items || []).map((it, k) => (
          <div key={k} data-cursor="link" className="rv pj-stack-item" style={{ transitionDelay: `${(k * 0.08).toFixed(2)}s` }}>
            <span className="mono accent">{pad2(k + 1)}</span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="pj-stack-name">{it.name}</span>
              <span className="mono">{(it.role || '').toUpperCase()}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
