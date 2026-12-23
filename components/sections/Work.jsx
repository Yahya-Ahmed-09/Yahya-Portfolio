'use client';
import projects from '@/content/projects.json';
import { useStore } from '@/lib/store';
import { scramble } from '@/lib/text';
import SectionHeading from '@/components/ui/SectionHeading';
import Media from '@/components/ui/Media';
import { projectLink } from '@/lib/links';

// Sticky stacked project cards: each card pins, the next slides over it while the previous scales down and dims.
export default function Work({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile);
  const total = String(projects.items.length).padStart(2, '0');
  return (
    <section id={id} data-scene={scene} data-label={label} data-screen-label={`${num} Work`} className="section">
      <div className="container">
        <SectionHeading num={num} label={projects.label} lines={projects.title} aside={projects.aside} />
        <div style={{ marginTop: 'min(10vh,calc(4vw + 28px))', display: 'flex', flexDirection: 'column' }}>
          {projects.items.map((p, i) => { const L = projectLink(p); return (
            <div key={p.number} style={{ position: 'sticky', top: `calc(11vh + ${i * 18}px)`, paddingBottom: '5vh' }}>
              <article data-proj={i} data-pcard="1"
                onMouseEnter={(e) => scramble(e.currentTarget.querySelector('[data-pname]'), 520)}
                style={{ position: 'relative', display: 'grid', gridTemplateColumns: m ? 'minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,1.25fr)', minHeight: m ? 'auto' : '72vh', background: 'var(--surface)', border: '1px solid rgba(245,245,242,0.1)', borderRadius: 6, overflow: 'hidden', transformOrigin: 'center top', willChange: 'transform' }}>
                <div style={{ padding: 'clamp(22px,3vw,48px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28 }}>
                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between' }}><span className="accent">{p.number} / {total}</span><span>{p.year}</span></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <h3 data-cursor="view" style={{ margin: 0, fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(36px,4.4vw,80px)', lineHeight: 0.92, letterSpacing: '-0.035em' }}><span data-pname="1">{p.title}</span></h3>
                    <span style={{ fontSize: 17, color: 'var(--soft)' }}>{p.category}</span>
                    <p style={{ margin: 0, maxWidth: 420, fontSize: 16, lineHeight: 1.55, color: 'var(--muted)', textWrap: 'pretty' }}>{p.description}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                    <span className="mono">{p.stack.toUpperCase()}</span>
                    <a href={L.href} target={L.target} rel={L.rel} data-cursor={L.cursor} data-magnetic="1" className="mono" style={{ display: 'flex', alignItems: 'center', gap: 12, height: 46, padding: '0 22px', borderRadius: 23, background: '#F5F5F2', color: '#050505' }}>{L.external ? projects.ctaExternal : projects.ctaPage} <span>{L.icon}</span></a>
                  </div>
                </div>
                <a href={L.href} target={L.target} rel={L.rel} data-cursor={L.cursor} aria-label={p.name} style={{ position: 'relative', overflow: 'hidden', minHeight: m ? '56vw' : 0, display: 'block' }}>
                  <Media src={p.image} alt={p.name} accent={p.accent} className="zoom-img" label={p.image ? null : 'PROJECT SHOT — ' + p.name.toUpperCase()} />
                </a>
              </article>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}
