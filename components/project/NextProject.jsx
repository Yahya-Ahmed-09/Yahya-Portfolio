import { projectLink } from '@/lib/links';

export default function NextProject({ next, total }) {
  const L = projectLink(next), pad2 = (n) => String(n).padStart(2, '0');
  return (
    <section data-ref="nextSec" data-chap="NEXT" data-screen-label="Next project" className="pj-next">
      <a href={L.href} target={L.target} rel={L.rel} data-cursor={L.cursor} className="pj-next-link">
        <span className="mono" style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span className="accent">{L.external ? 'NEXT — LIVE PROJECT' : 'NEXT CASE STUDY'}</span>
          <span>{next.number} / {pad2(total)}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <span className="rv pj-next-title">{next.title}</span>
          <span className="pj-next-cta">
            {L.external ? 'Visit site' : 'View case study'}
            <span className="pj-next-icon">{L.icon}</span>
          </span>
        </span>
        <span className="mono">{next.category.toUpperCase()} — {next.year}</span>
      </a>
      <div data-ref="nextPrev" className="pj-next-prev" style={{ '--acc': next.accent }}>
        {next.image ? <img src={next.image} alt="" loading="lazy" decoding="async" /> : null}
      </div>
    </section>
  );
}
