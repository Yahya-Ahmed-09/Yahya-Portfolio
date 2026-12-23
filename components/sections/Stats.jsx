'use client';
import stats from '@/content/stats.json';
import { useStore } from '@/lib/store';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Stats({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile);
  return (
    <section id={id} data-scene={scene} data-label={label} data-screen-label={`${num} Experience`} style={{ position: 'relative', padding: 'min(22vh,calc(9.9vw + 48px)) var(--pad) min(6vh,calc(2.7vw + 32px))' }}>
      <div className="container">
        <SectionHeading num={num} label={stats.label} lines={stats.title} aside={stats.aside} />
        <div data-rise="1" style={{ marginTop: 'min(10vh,calc(4vw + 28px))', display: 'grid', gridTemplateColumns: m ? 'repeat(2,minmax(0,1fr))' : `repeat(${stats.items.length},minmax(0,1fr))`, gap: '5vh clamp(20px,2.4vw,40px)' }}>
          {stats.items.map((s) => (
            <div key={s.label} data-fade="1" style={{ borderTop: '1px solid var(--line)', paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(48px,6vw,110px)', lineHeight: 0.9, letterSpacing: '-0.04em' }}>
                <span data-odo={s.value} data-suf={s.suffix || ''}>{s.value + (s.suffix || '')}</span>
              </span>
              <span className="mono">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
