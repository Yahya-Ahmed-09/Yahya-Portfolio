'use client';
import site from '@/content/site.json';
import sections from '@/content/sections.json';
import { useStore } from '@/lib/store';
import { scrollToId, setMenu } from '@/lib/engine';

export default function Header({ ticker, tickerPrefix }) {
  const m = useStore((s) => s.mobile), menu = useStore((s) => s.menu);
  const total = String(sections.sections.filter((s) => s.enabled !== false).length + 1).padStart(2, '0');
  const first = `01 / ${total} — ${sections.intro.label}`;
  return (
    <header data-ref="nav" className="header">
      <a href="/" onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); scrollToId('intro'); } }} data-cursor="link" className="brand">
        <span className="brand-name">{site.name.toUpperCase()}</span>
        <span className="mono" style={{ fontSize: 9 }}>{site.role.toUpperCase()}</span>
      </a>
      {/* Live section ticker — text is updated by the engine */}
      <span data-ref="secT" data-prefix={tickerPrefix} className="mono" style={{ display: m ? 'none' : 'block' }}>{ticker || first}</span>
      <div style={{ gridColumn: 3, justifySelf: 'end', display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={() => setMenu(!menu)} data-cursor="link" data-magnetic="1" className="menu-btn" aria-expanded={menu}>
          {menu ? 'CLOSE' : 'MENU'}
          <span className="burger">
            <span style={{ transform: menu ? 'translateY(2.75px) rotate(45deg)' : 'none' }} />
            <span style={{ transform: menu ? 'translateY(-2.75px) rotate(-45deg)' : 'none' }} />
          </span>
        </button>
      </div>
    </header>
  );
}
