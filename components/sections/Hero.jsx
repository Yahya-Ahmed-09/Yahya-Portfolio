'use client';
import hero from '@/content/hero.json';
import { useStore } from '@/lib/store';
import { scrollToId } from '@/lib/engine';

// Fixed hero layers. The name sits behind the particle canvas, the copy in front of it.
export default function HeroLayers() {
  const m = useStore((s) => s.mobile);
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };
  return (
    <>
      <div data-ref="hb" style={{ position: 'fixed', inset: 0, zIndex: 4, pointerEvents: 'none', willChange: 'transform' }}>
        <div data-ref="yb" className="hero-word" style={{ left: 'clamp(12px,2.6vw,44px)', top: '12vh' }}><span data-hsplit="1" style={{ display: 'block' }}>{hero.firstName}</span></div>
        <div data-ref="ab" className="hero-word" style={{ right: 'clamp(12px,2.6vw,44px)', bottom: '6vh' }}><span data-hsplit="1" data-d="0.12" style={{ display: 'block' }}>{hero.lastName}</span></div>
      </div>
      <div data-ref="hf" style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none', willChange: 'transform' }}>
        <div data-ref="hcopy" style={{ position: 'absolute', left: 'var(--pad)', top: '41vh', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 18, pointerEvents: 'auto' }}>
          <span data-hfade="1" className="mono accent">{hero.eyebrow}</span>
          <p data-hfade="1" style={{ margin: 0, fontSize: 16, lineHeight: 1.5, color: 'var(--soft)', textWrap: 'pretty' }}>{hero.intro}</p>
          <div data-hfade="1" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={'#' + hero.primaryCta.target} onClick={go(hero.primaryCta.target)} data-cursor="link" data-magnetic="1" className="pill pill-solid">{hero.primaryCta.label} <span>{hero.primaryCta.icon}</span></a>
            <a href={'#' + hero.secondaryCta.target} onClick={go(hero.secondaryCta.target)} data-cursor="link" data-magnetic="1" className="pill pill-ghost">{hero.secondaryCta.label} <span>{hero.secondaryCta.icon}</span></a>
          </div>
        </div>
        {!m && (
          <div className="mono" style={{ position: 'absolute', right: 'var(--pad)', top: '45vh', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {hero.meta.map((t) => <span key={t} data-hfade="1">{t}</span>)}
            <span data-hfade="1" style={{ color: '#F5F5F2', marginTop: 10 }}>{hero.metaHighlight}</span>
          </div>
        )}
        <div data-hfade="1" className="mono" style={{ position: 'absolute', left: 'var(--pad)', bottom: '6vh', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ position: 'relative', width: 1, height: 48, background: 'rgba(245,245,242,0.15)', overflow: 'hidden', display: 'block' }}>
            <span data-ref="cue" style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 14, background: '#F5F5F2', display: 'block' }} />
          </span>
          {hero.scrollCue}
        </div>
      </div>
    </>
  );
}
