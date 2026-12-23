'use client';
import { useEffect } from 'react';
import sectionsConfig from '@/content/sections.json';
import { Engine } from '@/lib/engine';
import Preloader from './layout/Preloader';
import Cursor from './layout/Cursor';
import Header from './layout/Header';
import Menu from './layout/Menu';
import ProgressRail from './layout/ProgressRail';
import Footer from './layout/Footer';
import SceneCanvas from './three/SceneCanvas';
import HeroLayers from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Toolkit from './sections/Toolkit';
import Capabilities from './sections/Capabilities';
import Process from './sections/Process';
import Stats from './sections/Stats';
import Testimonials from './sections/Testimonials';

// Register new section components here, then add them to content/sections.json.
const REGISTRY = { About, Work, Toolkit, Capabilities, Process, Stats, Testimonials };

export default function Site() {
  const sections = sectionsConfig.sections.filter((s) => s.enabled !== false && REGISTRY[s.component]);

  useEffect(() => {
    const engine = new Engine();
    engine.start();
    return () => engine.destroy();
  }, []);

  return (
    <>
      <HeroLayers />
      <SceneCanvas />
      <Header />
      <ProgressRail />
      <main style={{ position: 'relative' }}>
        <section id="intro" data-scene={sectionsConfig.intro.scene} data-label={sectionsConfig.intro.label} data-screen-label="01 Intro" style={{ position: 'relative', height: '170vh' }} />
        {sections.map((s, i) => {
          const C = REGISTRY[s.component];
          return <C key={s.id} id={s.id} scene={s.scene} label={s.label} num={String(i + 2).padStart(2, '0')} />;
        })}
        <Footer />
      </main>
      <Menu />
      <Preloader />
      <Cursor />
    </>
  );
}
