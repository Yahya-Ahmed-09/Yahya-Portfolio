'use client';
import { useRef, useState } from 'react';
import toolkit from '@/content/toolkit.json';
import SectionHeading from '@/components/ui/SectionHeading';

const EO = 'cubic-bezier(.19,1,.22,1)';
const pad2 = (n) => String(n).padStart(2, '0');
const C = 175.9; // ring circumference (r = 28)

// Mobile/tablet: segmented group switcher + swipeable tiles with animated proficiency rings.
export default function ToolkitMobile({ num }) {
  const groups = toolkit.groups, G = groups.length;
  const [g, setG] = useState(0), [ph, setPh] = useState(1);
  const timer = useRef(0), touch = useRef(null);
  const select = (next) => { if (next === g) return; clearTimeout(timer.current); setPh(0); timer.current = setTimeout(() => { setG(next); setPh(1); }, 220); };
  const onStart = (e) => { const t = e.touches[0]; touch.current = t ? [t.clientX, t.clientY] : null; };
  const onEnd = (e) => {
    const t = e.changedTouches[0], s = touch.current; if (!t || !s) return;
    const dx = t.clientX - s[0], dy = t.clientY - s[1];
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) select((g + (dx < 0 ? 1 : G - 1)) % G);
    touch.current = null;
  };
  const tiles = toolkit.items.map((it, i) => ({ ...it, i })).filter((it) => it.group === g);

  return (
    <div style={{ position: 'relative', zIndex: 3, padding: 'min(22vh,calc(9.9vw + 48px)) 16px min(10vh,calc(4.5vw + 32px))', maxWidth: 760, margin: '0 auto' }}>
      <SectionHeading num={num} label={toolkit.label} lines={toolkit.title} aside={`${toolkit.items.length} TOOLS`} h2Style={{ marginTop: 16, fontSize: 'clamp(34px,8.6vw,60px)' }} />
      <div data-fade="1" style={{ marginTop: 32, position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${G},minmax(0,1fr))`, padding: 4, border: '1px solid rgba(245,245,242,0.12)', borderRadius: 999 }}>
        <span style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: `calc((100% - 8px) / ${G})`, borderRadius: 999, background: '#F5F5F2', transform: `translateX(${g * 100}%)`, transition: 'transform .6s cubic-bezier(.77,0,.18,1)', display: 'block' }} />
        {groups.map((gr, gi) => (
          <button key={gr.label} onClick={() => select(gi)} className="mono" style={{ position: 'relative', height: 40, background: 'none', border: 0, padding: 0, letterSpacing: '0.12em', color: g === gi ? '#050505' : '#99999F', transition: 'color .5s' }}>{gr.short}</button>
        ))}
      </div>
      <div data-fade="1" onTouchStart={onStart} onTouchEnd={onEnd} style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 10 }}>
        {tiles.map((k, idx) => {
          const dl = ph ? (idx * 0.07).toFixed(2) + 's' : '0s';
          return (
            <div key={k.name} style={{ position: 'relative', overflow: 'hidden', border: '1px solid rgba(245,245,242,0.1)', borderRadius: 10, background: 'radial-gradient(160px circle at 100% 0%, rgba(77,124,254,0.12), rgba(77,124,254,0) 70%), #0C0C0F', padding: 16, display: 'flex', flexDirection: 'column', gap: 18, opacity: ph ? 1 : 0, transform: ph ? 'none' : 'translateY(18px) scale(0.97)', transition: `opacity .45s ease ${dl}, transform .7s ${EO} ${dl}` }}>
              <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9, letterSpacing: '0.14em' }}><span className="accent">{pad2(k.i + 1)}</span><span>SINCE {k.since}</span></div>
              <div style={{ position: 'relative', width: 68, height: 68 }}>
                <svg width="68" height="68" viewBox="0 0 68 68" style={{ display: 'block', transform: 'rotate(-90deg)' }}>
                  <circle cx="34" cy="34" r="28" fill="none" stroke="rgba(245,245,242,0.1)" strokeWidth="3" />
                  <circle cx="34" cy="34" r="28" fill="none" stroke="#4D7CFE" strokeWidth="3" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={(C * (1 - (ph ? k.proficiency / 10 : 0))).toFixed(1)} style={{ transition: `stroke-dashoffset 1.1s ${EO} ${dl}` }} />
                </svg>
                <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 17 }}>{k.proficiency * 10}%</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                <span style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(20px,5.4vw,30px)', lineHeight: 1, letterSpacing: '-0.02em' }}>{k.name}</span>
                <span className="mono" style={{ fontSize: 9, letterSpacing: '0.12em', lineHeight: 1.5 }}>{k.description.toUpperCase()}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mono" style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{groups[g].label}</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {groups.map((gr, gi) => <span key={gr.label} style={{ height: 4, width: g === gi ? 22 : 6, borderRadius: 2, background: g === gi ? '#4D7CFE' : 'rgba(245,245,242,0.25)', transition: `width .5s ${EO}, background .4s`, display: 'block' }} />)}
        </div>
        <span>SWIPE ⇄</span>
      </div>
    </div>
  );
}
