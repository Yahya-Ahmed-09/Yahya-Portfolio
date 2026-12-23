'use client';
export default function SceneCanvas() {
  return (
    <>
      {/* z-index 96 while the preloader runs (particles draw the tag above the curtains); engine drops it to 2 after the intro */}
      <canvas data-ref="canvas" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', display: 'block', pointerEvents: 'none', zIndex: 96 }} />
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2, background: 'radial-gradient(130% 100% at 50% 50%, rgba(5,5,5,0) 60%, rgba(5,5,5,0.7) 100%)' }} />
    </>
  );
}
