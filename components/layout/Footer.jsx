'use client';
import site from '@/content/site.json';
import footer from '@/content/footer.json';
import { useStore } from '@/lib/store';
import { scrollToId, setCtaHover } from '@/lib/engine';

export default function Footer() {
  const m = useStore((s) => s.mobile);
  const marq = (
    <span style={{ paddingRight: '0.3em' }}>
      {footer.marquee.primary} <span className="accent">/</span> <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,242,0.6)' }}>{footer.marquee.secondary}</span> <span className="accent">/</span>
    </span>
  );
  return (
    <footer id="contact" data-screen-label="Footer" style={{ position: 'relative', zIndex: 3, background: '#0B0B0D', borderTop: '1px solid rgba(245,245,242,0.08)', overflow: 'hidden' }}>
      <div data-rise="1" style={{ padding: 'min(10vh,calc(4.5vw + 48px)) var(--pad) min(7vh,calc(3.1vw + 32px))', display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,1.4fr) minmax(0,1fr) minmax(0,0.8fr)', gap: '48px 32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
          <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(32px,3vw,52px)', letterSpacing: '-0.03em', lineHeight: 1 }}>{site.name.toUpperCase()}</span>
          <span className="mono">{footer.tagline}</span>
          <a href={'mailto:' + site.email} onMouseEnter={() => setCtaHover(true)} onMouseLeave={() => setCtaHover(false)} data-cursor="open" data-magnetic="1"
            style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 14, height: 52, padding: '0 7px 0 22px', borderRadius: 26, background: '#F5F5F2', color: '#050505', fontSize: 15, fontWeight: 500 }}>
            {site.email} <span style={{ width: 38, height: 38, borderRadius: '50%', background: '#050505', color: '#F5F5F2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>↗</span>
          </a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span className="mono accent" style={{ fontSize: 9 }}>{footer.menuLabel}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px 24px' }}>
            {site.menu.map((l, i) => (
              <a key={l.target} href={'/#' + l.target} onClick={(e) => { e.preventDefault(); scrollToId(l.target); }} data-cursor="link" className="foot-link">
                <span className="mono" style={{ fontSize: 9, letterSpacing: 0 }}>{String(i + 1).padStart(2, '0')}</span>{l.label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span className="mono accent" style={{ fontSize: 9 }}>{footer.socialLabel}</span>
          {site.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" data-cursor="link" className="soc-link"><span>{s.label.toUpperCase()}</span><span>↗</span></a>
          ))}
        </div>
      </div>
      <div data-ref="marq" data-cursor="drag" style={{ borderTop: '1px solid rgba(245,245,242,0.08)', borderBottom: '1px solid rgba(245,245,242,0.08)', padding: '2.6vh 0', overflow: 'hidden', touchAction: 'pan-y', userSelect: 'none' }}>
        <div data-ref="marqIn" style={{ display: 'flex', width: 'max-content', whiteSpace: 'nowrap', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(52px,10vw,196px)', lineHeight: 0.95, letterSpacing: '-0.04em', willChange: 'transform' }}>
          {marq}{marq}
        </div>
      </div>
      <div className="mono" style={{ padding: '22px var(--pad) 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <span>{footer.copyright}</span>
        <span>{footer.note}</span>
        <button onClick={() => scrollToId('intro')} data-cursor="link" className="mono" style={{ background: 'none', border: 0, padding: '6px 0', color: '#F5F5F2' }}>{footer.backToTop}</button>
      </div>
    </footer>
  );
}
