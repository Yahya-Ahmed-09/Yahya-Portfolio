'use client';
import toolkit from '@/content/toolkit.json';
import { useStore } from '@/lib/store';
import ToolkitDesktop from './toolkit/ToolkitDesktop';
import ToolkitMobile from './toolkit/ToolkitMobile';

export default function Toolkit({ id, scene, label, num }) {
  const m = useStore((s) => s.mobile);
  return (
    <section id={id} data-ref="skSec" data-scene={scene} data-label={label} data-screen-label={`${num} Toolkit`} style={{ position: 'relative', height: m ? 'auto' : `${Math.max(3, toolkit.items.length) * 43}vh` }}>
      {m ? <ToolkitMobile num={num} /> : <ToolkitDesktop num={num} sectionId={id} />}
    </section>
  );
}
