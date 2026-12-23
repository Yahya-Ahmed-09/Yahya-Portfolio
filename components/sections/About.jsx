'use client';
import about from '@/content/about.json';
import { useStore } from '@/lib/store';
import SectionHeading from '@/components/ui/SectionHeading';

export default function About({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile);
  return (
    <section id={id} data-scene={scene} data-label={label} data-screen-label={`${num} About`} style={{ position: 'relative', padding: 'min(26vh,calc(11.7vw + 48px)) var(--pad) min(20vh,calc(9vw + 32px))' }}>
      <div className="container">
        <SectionHeading num={num} label={about.label} lines={about.title} aside={about.aside} />
        <div data-rise="1" style={{ display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,2.6fr)', gap: 32, marginTop: 'min(14vh,calc(5.6vw + 28px))' }}>
          <span data-scr="1" className="mono accent" style={{ paddingTop: 10 }}>{about.profileLabel}</span>
          <p data-words="1" style={{ margin: 0, maxWidth: '30ch', fontSize: 'clamp(24px,2.6vw,44px)', fontWeight: 500, lineHeight: 1.18, letterSpacing: '-0.02em' }}>{about.statement}</p>
        </div>
        <div data-rise="1" style={{ marginTop: 'min(14vh,calc(5.6vw + 28px))', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))' }}>
          {about.facts.map((f, i) => (
            <div key={f.label} data-fade="1" data-d={i * 0.08} style={{ borderTop: '1px solid var(--line)', padding: '18px 20px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="mono">{f.label}</span>
              {f.counter
                ? <span style={{ fontFamily: 'var(--display)', fontSize: 'clamp(48px,5vw,92px)', fontWeight: 600, lineHeight: 1, letterSpacing: '-0.03em' }}><span data-odo={f.value} data-suf={f.suffix || ''}>{f.value + (f.suffix || '')}</span></span>
                : <span style={{ fontFamily: 'var(--display)', fontSize: 'clamp(26px,2.4vw,40px)', fontWeight: 500, lineHeight: 1 }}>{f.value}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
