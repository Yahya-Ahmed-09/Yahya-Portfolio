// Image with clip-path reveal + scroll parallax. Empty src = striped placeholder.
export default function Figure({ src, alt, caption, fig, accent = '77,124,254', ratio = 'pj-r-wide', speed = 0.12, delay = 0, eager, label, wide, className = '' }) {
  return (
    <figure data-cursor="drag" className={`pj-fig${wide ? ' pj-wide' : ''} ${className}`}>
      <div className={`clip pj-media ${ratio}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
        <div data-par={speed} className="pj-par">
          {src
            ? <img src={src} alt={alt || caption || ''} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
            : <div className="pj-ph" style={{ '--acc': accent }} />}
        </div>
        {!src && label ? <span className="mono pj-ph-label">{label}</span> : null}
      </div>
      {(fig || caption) && (
        <figcaption className="mono pj-cap"><span>{fig}</span><span>{caption}</span></figcaption>
      )}
    </figure>
  );
}
