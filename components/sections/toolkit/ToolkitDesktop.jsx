'use client';
import { useRef } from 'react';
import toolkit from '@/content/toolkit.json';
import { useStore } from '@/lib/store';
import { scrollToProgress } from '@/lib/engine';
import SectionHeading from '@/components/ui/SectionHeading';

const EO = 'cubic-bezier(.19,1,.22,1)';
const pad2 = (n) => String(n).padStart(2, '0');

// Pinned 3D drum of tools (one wheel tick = one tool) with a live readout card.
export default function ToolkitDesktop({ num, sectionId }) {
  const drag = useRef(null), suppressClick = useRef(false);
  const short = useStore((s) => s.short), skill = useStore((s) => s.skill), auto = useStore((s) => s.autoSkill);
  const items = toolkit.items, n = items.length, ang = 360 / n, rad = (0.55 / Math.tan(Math.PI / n)).toFixed(3);
  const lit = Math.min(n - 1, skill >= 0 ? skill : auto), cur = items[lit], group = toolkit.groups[cur.group] || { label: '' };
  const goSkill = (i) => scrollToProgress(sectionId, (i + 0.5) / n, 1.3);
  const onDragStart = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    const span = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / span));
    drag.current = { y: e.clientY, progress, span, moved: false, pointerId: e.pointerId, target: e.currentTarget };
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onDragEnd);
    window.addEventListener('pointercancel', onDragCancel);
  };
  const onDragMove = (e) => {
    if (!drag.current || e.pointerId !== drag.current.pointerId) return;
    const delta = drag.current.y - e.clientY;
    if (Math.abs(delta) > 3 && !drag.current.moved) {
      drag.current.moved = true;
      drag.current.target.style.cursor = 'grabbing';
    }
    if (!drag.current.moved) return;
    e.preventDefault();
    const progress = Math.min(1, Math.max(0, drag.current.progress + delta / drag.current.span));
    scrollToProgress(sectionId, progress, 0.08);
  };
  const onDragEnd = (e) => {
    if (!drag.current || e.pointerId !== drag.current.pointerId) return;
    if (drag.current) suppressClick.current = drag.current.moved;
    drag.current.target.style.cursor = 'grab';
    drag.current = null;
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', onDragEnd);
    window.removeEventListener('pointercancel', onDragCancel);
  };
  const onDragCancel = (e) => {
    if (!drag.current || e.pointerId !== drag.current.pointerId) return;
    drag.current.target.style.cursor = 'grab';
    drag.current = null;
    suppressClick.current = false;
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', onDragEnd);
    window.removeEventListener('pointercancel', onDragCancel);
  };
  const onClickCapture = (e) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    e.preventDefault();
    e.stopPropagation();
  };
  const drumFont = 'clamp(30px,min(5.6vw,9vh),104px)';

  return (
    <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', zIndex: 3 }}>
      <div data-ref="tkGhost" aria-hidden="true" style={{ position: 'absolute', left: 0, top: '50%', marginTop: '-0.5em', whiteSpace: 'nowrap', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(140px,22vw,420px)', lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1px rgba(245,245,242,0.04)', pointerEvents: 'none', willChange: 'transform' }}>
        {group.label} — {group.label}
      </div>
      <div style={{ position: 'relative', height: '100%', maxWidth: 1696, margin: '0 auto', padding: short ? '11vh var(--pad) 4vh' : '13vh var(--pad) 6vh', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,0.75fr)', gridTemplateRows: 'auto minmax(0,1fr) auto', gap: short ? '2vh 4vw' : '3vh 4vw' }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <SectionHeading num={num} label={toolkit.label} lines={toolkit.title} h2Style={{ marginTop: short ? '2vh' : '4vh', fontSize: short ? 'clamp(34px,4.4vw,72px)' : undefined }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {toolkit.groups.map((g, gi) => {
                const on = cur.group === gi, first = items.findIndex((it) => it.group === gi);
                return (
                  <button key={g.label} onClick={() => first >= 0 && goSkill(first)} data-cursor="link" className="mono"
                    style={{ position: 'relative', overflow: 'hidden', height: 38, padding: '0 16px', borderRadius: 19, border: `1px solid ${on ? '#F5F5F2' : 'rgba(245,245,242,0.18)'}`, background: 'none', color: on ? '#050505' : '#99999F', letterSpacing: '0.14em', transition: 'color .5s, border-color .5s' }}>
                    <span style={{ position: 'absolute', inset: 0, background: '#F5F5F2', borderRadius: 19, transform: on ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform .7s cubic-bezier(.77,0,.18,1)', display: 'block' }} />
                    <span style={{ position: 'relative' }}>{pad2(gi + 1)} {g.label}</span>
                  </button>
                );
              })}
            </div>
          </SectionHeading>
        </div>

        {/* Drum */}
        <div onPointerDown={onDragStart} onClickCapture={onClickCapture} style={{ position: 'relative', perspective: 1100, display: 'flex', alignItems: 'center', WebkitMaskImage: 'linear-gradient(transparent, #000 18%, #000 82%, transparent)', maskImage: 'linear-gradient(transparent, #000 18%, #000 82%, transparent)', borderTop: '1px solid rgba(245,245,242,0.08)', borderBottom: '1px solid rgba(245,245,242,0.08)', cursor: 'grab', userSelect: 'none', touchAction: 'none' }}>
          <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '1.15em', marginTop: '-0.6em', fontSize: drumFont, borderTop: '1px solid rgba(77,124,254,0.35)', borderBottom: '1px solid rgba(77,124,254,0.35)', pointerEvents: 'none', display: 'block' }} />
          <div data-ref="drum" style={{ position: 'relative', width: '100%', height: '1.1em', fontFamily: 'var(--display)', fontWeight: 600, fontSize: drumFont, letterSpacing: '-0.035em', transformStyle: 'preserve-3d', willChange: 'transform' }}>
            {items.map((it, i) => (
              <button key={it.name} data-drum={i} onClick={() => goSkill(i)} data-cursor="link"
                style={{ position: 'absolute', left: 0, top: 0, height: '1.1em', lineHeight: '1.1em', display: 'flex', alignItems: 'center', gap: '0.3em', background: 'none', border: 0, padding: 0, font: 'inherit', letterSpacing: 'inherit', whiteSpace: 'nowrap', color: 'transparent', WebkitTextStroke: '1px rgba(245,245,242,0.55)', backfaceVisibility: 'hidden', transform: `rotateX(${-i * ang}deg) translateZ(${rad}em)`, transition: 'color .45s, -webkit-text-stroke-color .45s' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.13em', letterSpacing: '0.12em', WebkitTextStroke: '0px transparent', color: '#4D7CFE', fontWeight: 400 }}>{pad2(i + 1)}</span>{it.name}
              </button>
            ))}
          </div>
        </div>

        {/* Readout card */}
        <div data-rise="1" style={{ alignSelf: 'stretch', maxHeight: '100%', minHeight: 0, overflow: 'hidden', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.6vh', padding: 'clamp(16px,1.6vw,28px)', border: '1px solid rgba(245,245,242,0.1)', borderRadius: 8, background: 'linear-gradient(180deg, rgba(17,17,20,0.85), rgba(10,10,12,0.85))', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>MODULE / {group.label}</span><span className="accent">LIVE ●</span></div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ height: '1em', overflow: 'hidden', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(44px,min(7vw,11vh),132px)', lineHeight: 1, letterSpacing: '-0.05em' }}>
              <div style={{ transform: `translateY(${-lit}em)`, transition: `transform .55s ${EO}` }}>{items.map((_, i) => <div key={i} style={{ height: '1em' }}>{pad2(i + 1)}</div>)}</div>
            </div>
            <span className="mono" style={{ paddingBottom: 10 }}>/ {pad2(n)}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ height: '1.1em', overflow: 'hidden', fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(26px,2.3vw,40px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              <div style={{ transform: `translateY(${-lit * 1.1}em)`, transition: `transform .55s ${EO} .03s` }}>{items.map((it) => <div key={it.name} style={{ height: '1.1em', whiteSpace: 'nowrap' }}>{it.name}</div>)}</div>
            </div>
            <div className="mono" style={{ height: '1.5em', overflow: 'hidden', fontSize: 11, lineHeight: 1.5 }}>
              <div style={{ transform: `translateY(${-lit * 1.5}em)`, transition: `transform .55s ${EO} .06s` }}>{items.map((it) => <div key={it.name} style={{ height: '1.5em', whiteSpace: 'nowrap' }}>{it.description.toUpperCase()}</div>)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="mono" style={{ display: 'flex', justifyContent: 'space-between' }}><span>PROFICIENCY</span><span style={{ color: '#F5F5F2' }}>{cur.proficiency * 10}%</span></div>
            <div style={{ display: 'flex', gap: 4 }}>
              {Array.from({ length: 10 }, (_, k) => {
                const on = k < cur.proficiency, dl = (k * 0.02).toFixed(2) + 's';
                return <span key={k} style={{ flex: 1, height: 14, borderRadius: 2, background: on ? '#4D7CFE' : 'rgba(245,245,242,0.1)', transform: on ? 'scaleY(1)' : 'scaleY(0.4)', transformOrigin: 'bottom', transition: `background .5s ease ${dl}, transform .6s ${EO} ${dl}`, display: 'block' }} />;
              })}
            </div>
          </div>
          {!short && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 16, borderTop: '1px solid rgba(245,245,242,0.1)', paddingTop: '1.6vh' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><span className="mono">IN USE SINCE</span><span style={{ fontFamily: 'var(--display)', fontSize: 24, fontWeight: 500 }}>{cur.since}</span></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="mono">USED IN</span>
                <div style={{ display: 'grid' }}>
                  {items.map((it, i) => (
                    <div key={it.name} style={{ gridArea: '1 / 1', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {(it.usedIn || []).map((x, k) => {
                        const on = i === lit, dl = on ? (0.08 + k * 0.05).toFixed(2) + 's' : '0s';
                        return <span key={x} className="chip chip-blue" style={{ letterSpacing: '0.1em', padding: '6px 10px', opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(10px)', transition: `opacity .5s ease ${dl}, transform .7s ${EO} ${dl}` }}>{x}</span>;
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mono" style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ color: '#F5F5F2', minWidth: 46 }}>{pad2(lit + 1)}</span>
          <div style={{ flex: 1, display: 'flex', gap: 5 }}>
            {items.map((it, i) => <span key={it.name} style={{ flex: 1, height: 2, borderRadius: 1, background: i <= lit ? '#4D7CFE' : 'rgba(245,245,242,0.14)', transition: 'background .5s', display: 'block' }} />)}
          </div>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </div>
  );
}
