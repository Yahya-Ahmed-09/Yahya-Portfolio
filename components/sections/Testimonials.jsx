'use client';
import testimonials from '@/content/testimonials.json';
import { store, useStore } from '@/lib/store';
import { resetTestimonialTimer, setTestimonialHover } from '@/lib/engine';
import SectionHeading from '@/components/ui/SectionHeading';

const EO = 'cubic-bezier(.19,1,.22,1)';
const pad2 = (n) => String(n).padStart(2, '0');

export default function Testimonials({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile), tIdx = useStore((s) => s.tIdx);
  const items = testimonials.items, n = items.length;
  const goTo = (i) => { resetTestimonialTimer(); store.set({ tIdx: (i + n) % n }); };

  return (
    <section id={id} data-ref="tSec" data-scene={scene} data-label={label} data-screen-label={`${num} Testimonials`} style={{ position: 'relative', padding: 'min(22vh,calc(9.9vw + 48px)) var(--pad) min(18vh,calc(8.1vw + 32px))' }}>
      <div className="container">
        <SectionHeading num={num} label={testimonials.label} lines={testimonials.title} aside={testimonials.aside} />
        <div data-rise="1" onMouseEnter={() => setTestimonialHover(true)} onMouseLeave={() => setTestimonialHover(false)}
          style={{ marginTop: 'min(10vh,calc(4vw + 28px))', display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,0.32fr) minmax(0,1.4fr) minmax(0,0.6fr)', gap: '5vh 4vw', alignItems: 'start' }}>
          <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(80px,14vw,260px)', lineHeight: 0.7, color: '#4D7CFE' }}>“</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7vh' }}>
            <div style={{ display: 'grid' }}>
              {items.map((q, i) => {
                const on = i === tIdx;
                return (
                  <div key={q.name} aria-hidden={!on} style={{ gridArea: '1 / 1', display: 'flex', flexDirection: 'column', gap: '5vh', pointerEvents: on ? 'auto' : 'none' }}>
                    <blockquote style={{ margin: 0, fontSize: 'clamp(26px,2.9vw,50px)', fontWeight: 500, lineHeight: 1.16, letterSpacing: '-0.02em' }}>
                      {q.quote.split(' ').map((w, k) => (
                        <span key={k} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.1em', marginRight: '0.26em' }}>
                          <span style={{ display: 'inline-block', transform: on ? 'translateY(0)' : 'translateY(115%)', transition: `transform .95s ${EO} ${on ? (0.15 + k * 0.022).toFixed(3) : 0}s` }}>{w}</span>
                        </span>
                      ))}
                    </blockquote>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(12px)', transition: `opacity .6s ease ${on ? 0.5 : 0}s, transform .8s ${EO} ${on ? 0.5 : 0}s` }}>
                      <span style={{ position: 'relative', overflow: 'hidden', width: 56, height: 56, borderRadius: '50%', border: '1px solid rgba(245,245,242,0.2)', background: 'repeating-linear-gradient(135deg, rgba(245,245,242,0.06) 0 1px, transparent 1px 7px), #111114', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em' }}>
                        {q.avatar ? <img src={q.avatar} alt={q.name} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : q.initials}
                      </span>
                      <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><span style={{ fontSize: 17, fontWeight: 500 }}>{q.name}</span><span className="mono">{q.role}</span></span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <span className="mono" style={{ color: '#F5F5F2', minWidth: 64 }}>{pad2(tIdx + 1)} / {pad2(n)}</span>
              <div style={{ flex: 1, display: 'flex', gap: 8 }}>
                {items.map((q, i) => (
                  <button key={q.name} onClick={() => goTo(i)} data-cursor="link" aria-label={`Testimonial ${i + 1}`} style={{ flex: 1, height: 24, background: 'none', border: 0, padding: 0, display: 'flex', alignItems: 'center' }}>
                    <span style={{ position: 'relative', display: 'block', width: '100%', height: 2, background: 'rgba(245,245,242,0.15)', overflow: 'hidden' }}>
                      <span data-tbar="1" style={{ position: 'absolute', inset: 0, background: '#F5F5F2', transformOrigin: 'left', transform: 'scaleX(0)', display: 'block' }} />
                    </span>
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => goTo(tIdx - 1)} data-cursor="link" data-magnetic="1" className="round-btn" aria-label="Previous">←</button>
                <button onClick={() => goTo(tIdx + 1)} data-cursor="link" data-magnetic="1" className="round-btn" aria-label="Next">→</button>
              </div>
            </div>
          </div>
          <div />
        </div>
        <div style={{ marginTop: 'min(16vh,calc(6.4vw + 28px))', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span data-scr="1" className="mono">{testimonials.clientsLabel}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,170px),1fr))', borderTop: '1px solid rgba(245,245,242,0.12)', borderLeft: '1px solid rgba(245,245,242,0.12)' }}>
            {testimonials.clients.map((c, i) => (
              <span key={c.name} data-fade="1" data-d={i * 0.06} className="client">{c.logo ? <img src={c.logo} alt={c.name} loading="lazy" /> : c.name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
