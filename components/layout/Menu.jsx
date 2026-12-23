'use client';
import site from '@/content/site.json';
import { useStore } from '@/lib/store';
import { scrollToId } from '@/lib/engine';
import { scramble } from '@/lib/text';

export default function Menu() {
  const m = useStore((s) => s.mobile), open = useStore((s) => s.menu);
  return (
    <div aria-hidden={!open} style={{ position: 'fixed', inset: 0, zIndex: 90, background: '#0B0B0D', clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)', transition: 'clip-path 1s cubic-bezier(.77,0,.18,1)', display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,2fr) minmax(0,1fr)', gap: 40, padding: '120px var(--pad) 40px', boxSizing: 'border-box' }}>
      <nav style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {site.menu.map((l, i) => (
          <a key={l.target} href={'/#' + l.target} className="menu-link" data-cursor="link"
            onClick={(e) => { e.preventDefault(); scrollToId(l.target); }}
            onMouseEnter={(e) => scramble(e.currentTarget.querySelector('[data-mlink]'), 450)}
            style={{ display: 'flex', alignItems: 'baseline', gap: 18, padding: '6px 0', borderBottom: '1px solid rgba(245,245,242,0.07)', transform: open ? 'none' : 'translateY(60px)', opacity: open ? 1 : 0, transition: `transform 1s cubic-bezier(.19,1,.22,1) ${open ? 0.25 + i * 0.06 : 0}s, opacity .8s ease ${open ? 0.25 + i * 0.06 : 0}s, color .3s` }}>
            <span className="mono" style={{ fontSize: 11, letterSpacing: 0 }}>{String(i + 1).padStart(2, '0')}</span>
            <span data-mlink="1" style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(44px,6.6vw,110px)', letterSpacing: '-0.03em', lineHeight: 1 }}>{l.label}</span>
          </a>
        ))}
      </nav>
      <div className="mono" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 28, fontSize: 11, opacity: open ? 1 : 0, transition: 'opacity .6s ease .4s' }}>
        <span className="accent">{site.menuOverlay.connectLabel}</span>
        {site.socials.map((s, i) => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" data-cursor="link" style={{ display: 'flex', gap: 12, color: '#F5F5F2' }}>
            <span style={{ color: '#99999F' }}>{String(i + 1).padStart(2, '0')}</span>{s.label.toUpperCase()}
          </a>
        ))}
        <a href={'mailto:' + site.email} data-cursor="open" style={{ color: '#F5F5F2', marginTop: 12 }}>{site.email.toUpperCase()}</a>
        <span>{site.location} — {site.availability}</span>
      </div>
    </div>
  );
}
