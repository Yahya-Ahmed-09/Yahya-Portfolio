export default function QuoteBlock({ b }) {
  return (
    <div className="pj-row">
      <span className="pj-quote-mark">“</span>
      <div className="pj-col">
        <blockquote data-words="1" className="pj-lead" style={{ margin: 0 }}>
          {(b.text || '').split(' ').map((w, i) => <span key={i} data-w="1">{w} </span>)}
        </blockquote>
        <div className="rv" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="pj-avatar">{b.avatar ? <img src={b.avatar} alt={b.name} loading="lazy" /> : b.initials}</span>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 17, fontWeight: 500 }}>{b.name}</span>
            <span className="mono">{(b.role || '').toUpperCase()}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
