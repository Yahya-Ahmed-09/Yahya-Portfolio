'use client';
import capabilities from '@/content/capabilities.json';
import { useStore } from '@/lib/store';
import { scrollToProgress } from '@/lib/engine';
import SectionHeading from '@/components/ui/SectionHeading';
import CapabilityVisual from './capabilities/CapabilityVisual';

const EO = 'cubic-bezier(.19,1,.22,1)', EIO = 'cubic-bezier(.77,0,.18,1)';
const pad2 = (n) => String(n).padStart(2, '0');

// Pinned horizontal track of service cards; one wheel tick moves one card.
export default function Capabilities({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile), short = useStore((s) => s.short), cap = useStore((s) => s.cap);
  const items = capabilities.items, n = items.length;
  const go = (i) => { if (cap !== i) scrollToProgress(id, n > 1 ? i / (n - 1) : 0, 1.4); };
  const move = (e) => { const el = e.currentTarget, r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); };
  const cardW = m ? '86vw' : 'min(1180px,72vw)';

  return (
    <section id={id} data-ref="capSec" data-scene={scene} data-label={label} data-screen-label={`${num} Capabilities`} style={{ position: 'relative', height: `${Math.max(2, n) * 115}vh` }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', zIndex: 3, display: 'flex', flexDirection: 'column' }}>
        <div style={{ maxWidth: 1696, width: '100%', margin: '0 auto', padding: m ? '11vh 16px 0' : (short ? '11vh var(--pad) 0' : '13vh var(--pad) 0'), boxSizing: 'border-box' }}>
          <SectionHeading num={num} label={capabilities.label} lines={capabilities.title}
            h2Style={{ marginTop: m || short ? '2vh' : '4vh', fontSize: m ? 34 : (short ? 'clamp(32px,4vw,64px)' : 'clamp(36px,4.6vw,84px)') }}>
            {!m && (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}>
                <div style={{ height: '1em', overflow: 'hidden', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(48px,min(5vw,9vh),92px)', lineHeight: 1, letterSpacing: '-0.04em' }}>
                  <div style={{ transform: `translateY(${-cap}em)`, transition: `transform 1s ${EIO}` }}>{items.map((_, i) => <div key={i} style={{ height: '1em' }}>{pad2(i + 1)}</div>)}</div>
                </div>
                <span className="mono" style={{ paddingBottom: 8 }}>/ {pad2(n)} {capabilities.countLabel}</span>
              </div>
            )}
          </SectionHeading>
        </div>

        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', perspective: 1600, padding: '3vh 0' }}>
          <div data-ref="capTrack" style={{ display: 'flex', gap: m ? 14 : '3vw', padding: `0 ${m ? '7vw' : `calc((100vw - ${cardW}) / 2)`}`, height: '100%', maxHeight: m ? 640 : 'min(620px,100%)', width: 'max-content', willChange: 'transform', transformStyle: 'preserve-3d' }}>
            {items.map((c, i) => {
              const on = cap === i, D = (x) => (on ? x.toFixed(2) + 's' : '0s');
              return (
                <article key={c.title} data-ccard={i} onClick={() => go(i)} onMouseMove={move} data-cursor={on ? undefined : 'link'}
                  style={{ position: 'relative', flexShrink: 0, width: cardW, height: '100%', border: `1px solid ${on ? 'rgba(77,124,254,0.45)' : 'rgba(245,245,242,0.1)'}`, borderRadius: 10, overflow: 'hidden', background: `radial-gradient(600px circle at var(--mx,75%) var(--my,40%), rgba(77,124,254,${on ? 0.13 : 0.03}), rgba(77,124,254,0) 60%), #0B0B0E`, display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,1.05fr) minmax(0,1fr)', gridTemplateRows: m ? 'minmax(0,0.9fr) auto' : 'minmax(0,1fr)', transition: 'border-color .6s', willChange: 'transform,opacity' }}>
                  <div style={{ position: 'relative', order: m ? 0 : 2, borderLeft: m ? 0 : '1px solid rgba(245,245,242,0.1)', borderBottom: m ? '1px solid rgba(245,245,242,0.1)' : 0, background: 'linear-gradient(rgba(245,245,242,0.035) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(245,245,242,0.035) 1px, transparent 1px) 0 0 / 32px 32px', overflow: 'hidden' }}>
                    <CapabilityVisual type={c.visual} />
                    <span className="mono" style={{ position: 'absolute', left: 18, top: 16 }}>FIG. {pad2(i + 1)}</span>
                    <span className="mono" style={{ position: 'absolute', right: 18, bottom: 16 }}>{c.lead} — LIVE</span>
                  </div>
                  <div style={{ position: 'relative', padding: m ? 20 : 'clamp(24px,2.6vw,44px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2.2vh', minHeight: 0 }}>
                    <div className="mono" style={{ display: 'flex', justifyContent: 'space-between' }}><span className="accent">{pad2(i + 1)} — {c.lead}</span><span>SERVICE</span></div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
                      <div style={{ overflow: 'hidden', paddingBottom: '0.06em' }}>
                        <span style={{ display: 'block', fontFamily: 'var(--display)', fontWeight: 600, fontSize: m ? 30 : 'clamp(32px,min(3.4vw,6.4vh),62px)', lineHeight: 0.98, letterSpacing: '-0.03em', transform: on ? 'translateY(0)' : 'translateY(110%)', transition: `transform 1.1s ${EO} ${D(0.2)}` }}>{c.title}</span>
                      </div>
                      <p style={{ margin: 0, maxWidth: 420, fontSize: 16, lineHeight: 1.55, color: 'var(--soft)', textWrap: 'pretty', opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(16px)', transition: `opacity .7s ease ${D(0.35)}, transform 1s ${EO} ${D(0.35)}` }}>{c.description}</p>
                    </div>
                    {!(m || short) && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '0 20px' }}>
                        {c.deliverables.map((x, k) => {
                          const dl = D(0.45 + k * 0.08);
                          return (
                            <div key={x} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, padding: '1.3vh 0' }}>
                              <span style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'var(--line)', transformOrigin: 'left', transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 1s ${EIO} ${dl}`, display: 'block' }} />
                              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#4D7CFE', opacity: on ? 1 : 0, transition: `opacity .5s ease ${dl}` }}>✓</span>
                              <span style={{ fontSize: 15, fontWeight: 500, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(-12px)', transition: `opacity .6s ease ${dl}, transform .9s ${EO} ${dl}` }}>{x}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {c.stack.map((x, k) => { const dl = D(0.8 + k * 0.06); return <span key={x} className="chip" style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(10px)', transition: `opacity .5s ease ${dl}, transform .8s ${EO} ${dl}` }}>{x}</span>; })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div style={{ maxWidth: 1696, width: '100%', margin: '0 auto', padding: `0 var(--pad) ${m ? '4vh' : '6vh'}`, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: `repeat(${n},minmax(0,1fr))`, gap: 10 }}>
          {items.map((c, i) => (
            <button key={c.title} onClick={() => go(i)} data-cursor="link" style={{ background: 'none', border: 0, padding: 0, color: '#F5F5F2', display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}>
              <span style={{ position: 'relative', display: 'block', width: '100%', height: 2, background: 'rgba(245,245,242,0.12)', overflow: 'hidden' }}>
                <span data-cseg="1" style={{ position: 'absolute', inset: 0, background: '#4D7CFE', transformOrigin: 'left', transform: 'scaleX(0)', display: 'block' }} />
              </span>
              {!m && <span className="mono" style={{ display: 'flex', gap: 10, color: cap === i ? '#F5F5F2' : '#77777D', transition: 'color .4s' }}><span>{pad2(i + 1)}</span><span>{c.title}</span></span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
