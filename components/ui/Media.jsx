// Image with a graceful placeholder. Drop files into /public/images and reference them from JSON.
export default function Media({ src, alt = '', accent = '77,124,254', label, className, style }) {
  const base = { position: 'absolute', inset: '-4%', width: '108%', height: '108%', ...style };
  if (src) return <img src={src} alt={alt} loading="lazy" className={className} style={{ ...base, objectFit: 'cover' }} />;
  return (
    <>
      <div className={className} style={{ ...base, background: `repeating-linear-gradient(135deg, rgba(245,245,242,0.04) 0 1px, transparent 1px 14px), radial-gradient(90% 70% at 65% 30%, rgba(${accent},0.38), rgba(${accent},0) 72%), #101014` }} />
      {label ? <span className="mono" style={{ position: 'absolute', left: 18, bottom: 16, letterSpacing: '0.14em', color: '#B4B4B9' }}>{label}</span> : null}
    </>
  );
}
