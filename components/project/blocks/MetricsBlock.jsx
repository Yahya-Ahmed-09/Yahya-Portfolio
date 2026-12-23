const pad2 = (n) => String(n).padStart(2, '0');

// Full-width results grid. The final value is rendered (SSR/SEO); the engine counts up over it.
export default function MetricsBlock({ b }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
          <span className="mono accent">{b.num}</span>
          <span className="rv pj-label-text">{b.label}</span>
        </div>
        {b.note && <span className="rv mono">{b.note}</span>}
      </div>
      <div className="pj-metrics">
        {(b.items || []).map((it, k) => (
          <div key={k} className="rv pj-metric" style={{ transitionDelay: `${(k * 0.08).toFixed(2)}s` }}>
            <span className="mono" style={{ display: 'flex', justifyContent: 'space-between' }}><span className="accent">{pad2(k + 1)}</span><span>↗</span></span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              <span className="pj-metric-num">
                <span style={{ display: 'grid' }}>
                  <span style={{ gridArea: '1 / 1', visibility: 'hidden' }}>{it.value}</span>
                  <span data-count={it.value} style={{ gridArea: '1 / 1' }}>{it.value}</span>
                </span>
                {it.suffix ? <span className="pj-metric-suf">{it.suffix}</span> : null}
              </span>
              <span style={{ position: 'relative', display: 'block', height: 1, background: 'rgba(245,245,242,0.12)' }}>
                <span className="ln" style={{ position: 'absolute', inset: 0, background: '#4D7CFE', transitionDuration: '1.6s', transitionDelay: `${(k * 0.08 + 0.08).toFixed(2)}s`, display: 'block' }} />
              </span>
              <span style={{ fontSize: 15, lineHeight: 1.4, color: 'var(--soft)' }}>{it.label}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
