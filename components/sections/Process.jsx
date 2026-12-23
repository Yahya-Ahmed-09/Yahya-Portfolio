'use client';
import processData from '@/content/process.json';
import { useStore } from '@/lib/store';
import { scrollToProgress } from '@/lib/engine';
import SectionHeading from '@/components/ui/SectionHeading';

const EO = 'cubic-bezier(.19,1,.22,1)', EIO = 'cubic-bezier(.77,0,.18,1)';
const pad2 = (n) => String(n).padStart(2, '0');

// Desktop: pinned horizontal timeline; scroll advances the step. Mobile: stacked list.
export default function Process({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile), step = useStore((s) => s.step);
  const steps = processData.steps, n = steps.length, cur = steps[Math.min(step, n - 1)];

  return (
    <section id={id} data-ref="procSec" data-scene={scene} data-label={label} data-screen-label={`${num} Process`} style={{ position: 'relative', height: m ? 'auto' : `${Math.max(2, n) * 73}vh` }}>
      <div style={{ position: m ? 'relative' : 'sticky', top: 0, height: m ? 'auto' : '100vh', zIndex: 3, padding: 'min(14vh,calc(6.3vw + 48px)) var(--pad) min(8vh,calc(3.6vw + 32px))', boxSizing: 'border-box', maxWidth: 1696, margin: '0 auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '7vh' }}>
        <SectionHeading num={num} label={processData.label} lines={processData.title}>
          {!m && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
              <span style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(48px,5vw,92px)', lineHeight: 0.85, letterSpacing: '-0.04em' }}>{pad2(step + 1)}</span>
                <span className="mono">/ {pad2(n)}</span>
              </span>
              <span className="mono">{processData.timelineLabel} — <span style={{ color: '#F5F5F2' }}>{cur.week}</span></span>
            </div>
          )}
        </SectionHeading>

        {!m ? (
          <>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: `calc(100% / ${n * 2})`, right: `calc(100% / ${n * 2})`, top: 7, height: 1, background: 'var(--line)' }}>
                <span data-ref="pfill" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#4D7CFE,#815BFF)', transformOrigin: 'left', transform: 'scaleX(0)', display: 'block' }} />
              </div>
              <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${n},minmax(0,1fr))` }}>
                {steps.map((s, i) => {
                  const on = i <= step, c = i === step;
                  return (
                    <button key={s.title} data-step={i} onClick={() => scrollToProgress(id, (i + 0.5) / n, 1.4)} data-cursor="link" style={{ background: 'none', border: 0, padding: 0, color: '#F5F5F2', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
                      <span style={{ width: 15, height: 15, borderRadius: '50%', border: `1px solid ${on ? '#4D7CFE' : 'rgba(245,245,242,0.35)'}`, background: on ? '#4D7CFE' : '#050505', boxShadow: c ? '0 0 0 7px rgba(77,124,254,0.18), 0 0 18px rgba(77,124,254,0.8)' : 'none', boxSizing: 'border-box', transform: c ? 'scale(1.35)' : 'scale(1)', transition: `transform .6s ${EO}, background .4s, box-shadow .4s, border-color .4s`, display: 'block' }} />
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', color: c ? '#4D7CFE' : on ? '#99999F' : '#55555B', transition: 'color .4s' }}>{pad2(i + 1)}</span>
                      <span style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(18px,1.5vw,26px)', lineHeight: 1, color: c ? '#F5F5F2' : on ? '#99999F' : '#55555B', transition: 'color .4s' }}>{s.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr) minmax(0,0.85fr)', gap: '4vw', alignItems: 'end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ height: '1em', overflow: 'hidden', fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(48px,5.4vw,100px)', lineHeight: 1, letterSpacing: '-0.035em' }}>
                  <div style={{ transform: `translateY(${-step}em)`, transition: `transform .9s ${EIO}` }}>{steps.map((s) => <div key={s.title} style={{ height: '1em', whiteSpace: 'nowrap' }}>{s.title}</div>)}</div>
                </div>
                <div style={{ height: '1.6em', overflow: 'hidden', fontSize: 17, lineHeight: 1.6, color: 'var(--soft)' }}>
                  <div style={{ transform: `translateY(${-step * 1.6}em)`, transition: `transform .9s ${EIO} .06s` }}>{steps.map((s) => <div key={s.title} style={{ height: '1.6em', whiteSpace: 'nowrap' }}>{s.description}</div>)}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span className="mono">{processData.deliverablesLabel}</span>
                <div style={{ display: 'grid' }}>
                  {steps.map((s, i) => (
                    <div key={s.title} style={{ gridArea: '1 / 1', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {s.deliverables.map((x, k) => {
                        const c = i === step, dl = c ? (0.2 + k * 0.08).toFixed(2) + 's' : '0s';
                        return <span key={x} className="chip chip-blue" style={{ fontSize: 11, padding: '10px 14px', background: 'rgba(77,124,254,0.08)', opacity: c ? 1 : 0, transform: c ? 'none' : 'translateY(14px)', transition: `opacity .5s ease ${dl}, transform .8s ${EO} ${dl}` }}>{x}</span>;
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div />
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {steps.map((s, i) => (
              <div key={s.title} data-fade="1" style={{ borderTop: '1px solid var(--line)', padding: '28px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="mono accent">{pad2(i + 1)} — {s.week}</span>
                <span style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 34, lineHeight: 1 }}>{s.title}</span>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: '#B4B4B9' }}>{s.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{s.deliverables.map((x) => <span key={x} className="chip chip-blue">{x}</span>)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
