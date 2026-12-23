'use client';
import { useEffect } from 'react';
import { PageEngine } from '@/lib/pageEngine';
import Header from '@/components/layout/Header';
import Menu from '@/components/layout/Menu';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';
import ProjectHero from './ProjectHero';
import Figure from './Figure';
import NextProject from './NextProject';
import { BLOCKS } from './blocks';

const pad2 = (n) => String(n).padStart(2, '0');
const MEDIA = new Set(['image', 'gallery']);

export default function ProjectPage({ project, next, total }) {
  useEffect(() => {
    const e = new PageEngine(); e.start();
    return () => e.destroy();
  }, [project.slug]);

  // Number chapters and figures once, so blocks stay simple.
  let chap = 0, fig = 1;
  const blocks = project.blocks.map((b, i) => {
    const prev = project.blocks[i - 1];
    const o = { ...b, key: i, num: b.label ? `(${pad2(++chap)})` : '', line: i > 0 && !MEDIA.has(b.type) && !(prev && MEDIA.has(prev.type)) };
    if (b.type === 'image') o.fig = `FIG. ${pad2(++fig)}`;
    if (b.type === 'gallery') o.images = (b.images || []).map((im) => ({ ...im, fig: `FIG. ${pad2(++fig)}` }));
    return o;
  });

  return (
    <>
      <div style={{ position: 'fixed', left: 0, right: 0, top: 0, height: 2, zIndex: 93, background: 'rgba(245,245,242,0.08)' }}>
        <div data-ref="pjProg" style={{ height: '100%', background: 'linear-gradient(90deg,#4D7CFE,#815BFF)', transformOrigin: 'left', transform: 'scaleX(0)' }} />
      </div>
      <Header ticker={`${project.title} — INTRO`} tickerPrefix={project.title} />
      <main style={{ position: 'relative' }}>
        <ProjectHero project={project} total={total} />
        <section data-screen-label="Cover" className="pj-cover-wrap">
          <Figure src={project.cover?.src} caption={project.cover?.caption} fig="FIG. 01" accent={project.accent} ratio="pj-r-cover" speed={0.12} eager label="COVER IMAGE — 2400 × 1350" />
        </section>
        <div className="pj-wrap">
          {blocks.map((b) => {
            const B = BLOCKS[b.type];
            if (!B) return null;
            return (
              <div key={b.key} data-chap={b.label || ''} className={`pj-block${b.line ? ' pj-line' : ''}`}>
                <B b={b} accent={project.accent} />
              </div>
            );
          })}
        </div>
        <NextProject next={next} total={total} />
        <Footer />
      </main>
      <Menu />
      <Cursor />
    </>
  );
}
