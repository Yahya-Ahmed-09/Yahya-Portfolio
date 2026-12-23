export default function ProjectHero({ project: p, total }) {
  const pad2 = (n) => String(n).padStart(2, '0');
  const big = p.title.length > 7;
  return (
    <section data-screen-label="Hero" className="pj-hero">
      <div className="rv mono pj-hero-top">
        <span className="accent">(CASE STUDY {p.number} / {pad2(total)})</span>
        <span>{p.category.toUpperCase()} — {p.year}</span>
      </div>
      <h1 aria-label={p.title} className={`pj-title${big ? ' pj-title-long' : ''}`}>
        {[...p.title].map((c, i) => (
          <span key={i} className="pj-ch-mask" aria-hidden="true">
            <span className="ch" style={{ transitionDelay: `${(0.1 + i * 0.05).toFixed(2)}s` }}>{c}</span>
          </span>
        ))}
      </h1>
      <div className="pj-hero-grid">
        <p className="rv pj-summary" style={{ transitionDelay: '.3s' }}>{p.summary || p.description}</p>
        <div className="pj-meta">
          {p.meta.map((m, i) => {
            const d = `${(0.4 + i * 0.08).toFixed(2)}s`;
            return (
              <div key={m.label} className="pj-meta-item">
                <span className="ln pj-rule" style={{ transitionDelay: d }} />
                <span className="mono">{m.label}</span>
                <span className="rv" style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.4, transitionDelay: d }}>{m.value}</span>
              </div>
            );
          })}
        </div>
      </div>
      {p.url ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="open" data-magnetic="1" className="rv pill pill-solid" style={{ marginTop: '5vh', display: 'inline-flex', transitionDelay: '.6s' }}>
          Visit live site <span>↗</span>
        </a>
      ) : null}
    </section>
  );
}
